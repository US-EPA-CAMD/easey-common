import { createMock, DeepMocked } from '@golevelup/ts-jest';
import { ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { LookupType } from '../enums';
import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  let configService: DeepMocked<ConfigService>;
  let dataSource: DeepMocked<DataSource>;
  let guard: RolesGuard;
  let reflector: DeepMocked<Reflector>;

  beforeEach(() => {
    configService = createMock<ConfigService>();
    dataSource = createMock<DataSource>();
    reflector = createMock<Reflector>();
    guard = new RolesGuard(reflector, configService, dataSource);
  });

  it('normalizes integer unit IDs before checking access', async () => {
    const context = createMock<ExecutionContext>();
    const request = {
      params: { unitId: '42' },
      user: {
        facilities: [{ facId: 1, orisCode: 3, permissions: [] }],
        roles: [],
        userId: 'user-1',
      },
    };

    context.switchToHttp().getRequest.mockReturnValue(request);
    reflector.get.mockReturnValueOnce(LookupType.Unit).mockReturnValueOnce({
      pathParam: 'unitId',
      enforceEvalSubmitCheck: false,
    });
    configService.get
      .mockReturnValueOnce('production')
      .mockReturnValueOnce(true);
    dataSource.manager.query.mockImplementation(async (query: string) => {
      if (query.includes('user_check_out')) {
        return [{ unit_id: 42 }];
      }

      if (query.includes('get_facility_units')) {
        return [{ get_facility_units: 42 }];
      }

      return [];
    });

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(request).toHaveProperty('allowedUnits', new Set(['42']));
  });
});
