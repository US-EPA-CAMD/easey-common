## [21.6.6](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.5...v21.6.6) (2026-12-08)


### Bug Fixes

* [#7305](https://github.com/US-EPA-CAMD/easey-common/issues/7305) logs sent to Cloud.gov now use JSON format ([96ba192](https://github.com/US-EPA-CAMD/easey-common/commit/96ba192e5582d3623e8f2268b3b91ad00c94948c))

## [21.6.5](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.4...v21.6.5) (2026-10-08)


### Bug Fixes

* RolesGuard uses strict Set.has() comparisons. Previous String representation of numeric values will now need to be treated as ints. [#7307](https://github.com/US-EPA-CAMD/easey-common/issues/7307) ([8a71576](https://github.com/US-EPA-CAMD/easey-common/commit/8a715768e092001558fbdae884c89429f4432e1c))

## [21.6.4](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.3...v21.6.4) (2026-10-06)


### Bug Fixes

* moved regex-parameter.ts to be shared from here  [#6307](https://github.com/US-EPA-CAMD/easey-common/issues/6307) ([0c79646](https://github.com/US-EPA-CAMD/easey-common/commit/0c7964698c44893ad213499f691c25569281d898))

## [21.6.3](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.2...v21.6.3) (2026-09-22)


### Bug Fixes

* added a period end of a sentence. [#6307](https://github.com/US-EPA-CAMD/easey-common/issues/6307) ([db9aef5](https://github.com/US-EPA-CAMD/easey-common/commit/db9aef578e56a6b1ea1c7ef8f7dfefc94de3d811))

## [21.6.2](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.1...v21.6.2) (2026-09-03)


### Bug Fixes

* release a new version for dependabot updates ([a44fe68](https://github.com/US-EPA-CAMD/easey-common/commit/a44fe68d74274124ba6c5d374648c31a75d122d8))

## [21.6.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.6.0...v21.6.1) (2026-09-02)


### Bug Fixes

* Update node to version 24.x ([b6a366b](https://github.com/US-EPA-CAMD/easey-common/commit/b6a366b53c20d44984ff257cdca0d15f0cd50c20))

# [21.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.8...v21.6.0) (2026-08-21)


### Bug Fixes

* **6037:** update blocking statuses ([8cb6628](https://github.com/US-EPA-CAMD/easey-common/commit/8cb662866983d16c6d7db5ade0e73efd757c3b99))


### Features

* **6037:** update role guard to check for in-progress bulk imports ([21e40bb](https://github.com/US-EPA-CAMD/easey-common/commit/21e40bbdc25d22b86925220a3540a60b2d0fed0f))

## [21.5.8](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.7...v21.5.8) (2026-08-11)


### Bug Fixes

* Update typeorm dependency to 0.3.31 ([d9be29e](https://github.com/US-EPA-CAMD/easey-common/commit/d9be29e228dc7a921e9ebaeb7bec1adbb4f53d6f))
* Update typeorm dependency to 0.3.31 ([cfec63e](https://github.com/US-EPA-CAMD/easey-common/commit/cfec63e3b18a89f8bdcd0442a7ca376283fb0ee6))

## [21.5.7](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.6...v21.5.7) (2026-06-04)


### Bug Fixes

* [#7196](https://github.com/US-EPA-CAMD/easey-common/issues/7196) release new version as part of 7196 ([bcfa71f](https://github.com/US-EPA-CAMD/easey-common/commit/bcfa71f8c3f19e7a4fab52fb19096bcb8f47941d))

## [21.5.6](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.5...v21.5.6) (2026-06-02)


### Bug Fixes

* [#7196](https://github.com/US-EPA-CAMD/easey-common/issues/7196) updated typeorm dependency to version 0.3.30. ([88cbab8](https://github.com/US-EPA-CAMD/easey-common/commit/88cbab8f20feea8b6ae26d60d77bfeee23b7fe26))

## [21.5.5](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.4...v21.5.5) (2026-05-15)


### Bug Fixes

* **regex:** add quotes to regex patterns for valid PostgreSQL syntax ([57dab06](https://github.com/US-EPA-CAMD/easey-common/commit/57dab06f1a1126b88dba7f378f9cf7dc19691a53))

## [21.5.4](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.3...v21.5.4) (2026-04-29)


### Bug Fixes

* trigger release for [#6897](https://github.com/US-EPA-CAMD/easey-common/issues/6897) delimiter regex update ([ad45985](https://github.com/US-EPA-CAMD/easey-common/commit/ad4598545400893057b7949c8c2f63ae3c686d7a))

## [21.5.3](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.2...v21.5.3) (2026-04-21)


### Bug Fixes

* **83566:** resolve IsInYearRange max year at validation time, not module load ([775cfd1](https://github.com/US-EPA-CAMD/easey-common/commit/775cfd1a416d10eda2297794e6c2a0b27fad36ff))

## [21.5.2](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.1...v21.5.2) (2026-04-14)


### Bug Fixes

* bump patch version ([5178a96](https://github.com/US-EPA-CAMD/easey-common/commit/5178a96425535fce518b0f65bb961e9c6a7724fb))

## [21.5.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.5.0...v21.5.1) (2026-02-04)


### Bug Fixes

* version update ([0ea1c55](https://github.com/US-EPA-CAMD/easey-common/commit/0ea1c559e8f76855bad8efe8fb394ea34b4ecaf0))

# [21.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.6...v21.5.0) (2026-01-20)


### Features

* **7093:** update node version in workflows ([92fce4d](https://github.com/US-EPA-CAMD/easey-common/commit/92fce4dff03c11f33044105571bd68fc27f8a766))
* **7093:** upgrade to Node v22 ([25b6829](https://github.com/US-EPA-CAMD/easey-common/commit/25b68295624b34101172884bc7676ced3ee7b799))

## [21.4.6](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.5...v21.4.6) (2026-01-15)


### Bug Fixes

* release new version ([fcd0292](https://github.com/US-EPA-CAMD/easey-common/commit/fcd0292e10301fb4761676db22d10380f817f34d))

## [21.4.5](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.4...v21.4.5) (2025-12-09)


### Bug Fixes

* [#7009](https://github.com/US-EPA-CAMD/easey-common/issues/7009) Updated TypeORM Dependency to v 0.3.28 ([464fcc8](https://github.com/US-EPA-CAMD/easey-common/commit/464fcc8c3ba4715b4dcdaf1939b8eb5fb7d26a4e))

## [21.4.4](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.3...v21.4.4) (2025-12-02)


### Bug Fixes

* add Delimited instead of comma ([69d34bf](https://github.com/US-EPA-CAMD/easey-common/commit/69d34bfbf88efc40807b2270b2440268122f91cf))

## [21.4.3](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.2...v21.4.3) (2025-11-07)


### Bug Fixes

* added useSlaveryRepository to index.ts ([5e42a97](https://github.com/US-EPA-CAMD/easey-common/commit/5e42a9719d871e5997c726b60a8a46610521d1b9))

## [21.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.1...v21.4.2) (2025-11-07)


### Bug Fixes

* added useSlaveRepository - Executes a database operation using a slave ([528ec7b](https://github.com/US-EPA-CAMD/easey-common/commit/528ec7bae4622327f4ed9e8808d54a155e311b97))

## [21.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.4.0...v21.4.1) (2025-11-04)


### Bug Fixes

* updated comment to trigger release ([966c8ba](https://github.com/US-EPA-CAMD/easey-common/commit/966c8babe463df3f006d8b1f86cb9a968ae2dba0))

# [21.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.6...v21.4.0) (2025-11-04)


### Bug Fixes

* remove falling back to the EASEY_DB_REPLICA_HOST value ([5a0d849](https://github.com/US-EPA-CAMD/easey-common/commit/5a0d84937a9be6729b8f627097709a170dff0f08))


### Features

* added withSlaveConnection and withMasterConnection funtion for enable access to read replica ([2d980cf](https://github.com/US-EPA-CAMD/easey-common/commit/2d980cfc460b12920d107d1294c929172ecd1403))

## [21.3.6](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.5...v21.3.6) (2025-10-20)


### Bug Fixes

* [#6933](https://github.com/US-EPA-CAMD/easey-common/issues/6933) Fix security vulnerability that exposes CLIENT_ID and CLIENT_SECRET in the browser. ([632cd0b](https://github.com/US-EPA-CAMD/easey-common/commit/632cd0b7302050336f565707d81f38d4e0ec97a6))

## [21.3.5](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.4...v21.3.5) (2025-10-16)


### Bug Fixes

* fix Axios error log formatting ([ed9e84b](https://github.com/US-EPA-CAMD/easey-common/commit/ed9e84bf978f553eb855aca53e78db855a966ba0))

## [21.3.4](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.3...v21.3.4) (2025-10-15)


### Bug Fixes

* updated typeOrm and updating version. ([d01e9aa](https://github.com/US-EPA-CAMD/easey-common/commit/d01e9aa95f56ae60e2ad03cf00c7b1c180bb5fd9))

## [21.3.3](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.2...v21.3.3) (2025-10-03)


### Bug Fixes

* audit message output unique ([d182a8d](https://github.com/US-EPA-CAMD/easey-common/commit/d182a8d16acbda5205310965b0c638c7875d913d))

## [21.3.2](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.1...v21.3.2) (2025-08-22)


### Bug Fixes

* sha.js update ([e387f13](https://github.com/US-EPA-CAMD/easey-common/commit/e387f13aeebbeab7f024ec5b083bd238ce839d87))

## [21.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.3.0...v21.3.1) (2025-08-21)


### Bug Fixes

* update yarn.lock ([8596e46](https://github.com/US-EPA-CAMD/easey-common/commit/8596e46896f947d6575ed8e1f1a11c2880fbdeab))
* upgrade jest dependency from v29 to v30 ([604a377](https://github.com/US-EPA-CAMD/easey-common/commit/604a3770aeb7141de240191e84773636c152b3b9))

# [21.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.2.1...v21.3.0) (2025-08-20)


### Features

* **6790:** added LookupType.Unit and accompanying RolesGuard logic ([5ca3069](https://github.com/US-EPA-CAMD/easey-common/commit/5ca3069efb4727c69eafd78e431244e0c6cabe99))

## [21.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.2.0...v21.2.1) (2025-08-06)


### Bug Fixes

* DB Health check now provides a configurable timeout value, defaults to 300000 ([a510646](https://github.com/US-EPA-CAMD/easey-common/commit/a510646ef28bbddfa1ed1ce55ceeaa3fd85a591e))
* DB Health check now provides a configurable timeout value, defaults to 5000 ([6b24ca8](https://github.com/US-EPA-CAMD/easey-common/commit/6b24ca83b5d625c5decc9b290782c13b60f1c251))

# [21.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.17...v21.2.0) (2025-08-05)


### Bug Fixes

* **6804:** corrected OpenAPI Security Scheme definitions ([9e1e02d](https://github.com/US-EPA-CAMD/easey-common/commit/9e1e02db4131a7b7d95f27c5179913cba1b6972a))


### Features

* **6804:** added property metadata entries ([b67bc06](https://github.com/US-EPA-CAMD/easey-common/commit/b67bc0608cae40fceac34ec6c9804403964a80f6))

## [21.1.17](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.16...v21.1.17) (2025-07-28)


### Bug Fixes

* Merge pull request [#231](https://github.com/US-EPA-CAMD/easey-common/issues/231) from US-EPA-CAMD/fix/6848-correct-role-guard-location-validation ([bfa0ec3](https://github.com/US-EPA-CAMD/easey-common/commit/bfa0ec33112710da9e9e5565223d8e3022371863))

## [21.1.16](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.15...v21.1.16) (2025-07-23)


### Bug Fixes

* Merge pull request [#230](https://github.com/US-EPA-CAMD/easey-common/issues/230) from US-EPA-CAMD/fix/6848-correct-role-guard-location-validation ([4d8b3b4](https://github.com/US-EPA-CAMD/easey-common/commit/4d8b3b4b7ec1a7aa5a39ca02715049c9d276a936))

## [21.1.15](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.14...v21.1.15) (2025-07-22)


### Bug Fixes

* **6752:** update a comment ([359d4ae](https://github.com/US-EPA-CAMD/easey-common/commit/359d4aef435d5d9b4955ba1a0b7dea770deaec41))

## [21.1.14](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.13...v21.1.14) (2025-07-17)


### Bug Fixes

* Merge pull request [#226](https://github.com/US-EPA-CAMD/easey-common/issues/226) from US-EPA-CAMD/fix/[#6748](https://github.com/US-EPA-CAMD/easey-common/issues/6748)-implement-trx-to-avoid-partial-imports ([51af623](https://github.com/US-EPA-CAMD/easey-common/commit/51af6238b2720158cfe958fb2c31e37b925f030c))

## [21.1.13](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.12...v21.1.13) (2025-07-17)


### Bug Fixes

* format comments to force new release version ([aa5a39e](https://github.com/US-EPA-CAMD/easey-common/commit/aa5a39eebd9f20a3a6e8937b718c78f544ed9436))

## [21.1.12](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.11...v21.1.12) (2025-07-17)


### Bug Fixes

* Merge pull request [#224](https://github.com/US-EPA-CAMD/easey-common/issues/224) from US-EPA-CAMD/fix/force-new-version ([4baec20](https://github.com/US-EPA-CAMD/easey-common/commit/4baec2039d70a8dffcc2715b602bb551d324e474))

## [21.1.11](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.10...v21.1.11) (2025-07-17)


### Bug Fixes

* Merge pull request [#223](https://github.com/US-EPA-CAMD/easey-common/issues/223) from US-EPA-CAMD/fix/6809-preparer-forbidden-resource ([55cc655](https://github.com/US-EPA-CAMD/easey-common/commit/55cc655ff3751e93337dfb606b9b8822e6c04662))

## [21.1.10](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.9...v21.1.10) (2025-07-11)


### Bug Fixes

* resolve issue with preparer access in facility permissions logic of canActivate ([cb1ebc3](https://github.com/US-EPA-CAMD/easey-common/commit/cb1ebc33edfea0e2f535d4d590d7d7adfb1fe0a6))

## [21.1.9](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.8...v21.1.9) (2025-06-02)


### Bug Fixes

* audit log moreInfo ([3c2db70](https://github.com/US-EPA-CAMD/easey-common/commit/3c2db70e2541b328f3062e60f7961667f2e8e1cb))

## [21.1.8](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.7...v21.1.8) (2025-05-30)


### Bug Fixes

* GatewayGuard now skips /health endpoints. ([36a8401](https://github.com/US-EPA-CAMD/easey-common/commit/36a8401240e1586873ce3cf681c8a955d319a71c))

## [21.1.7](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.6...v21.1.7) (2025-05-29)


### Bug Fixes

* added logging to identify health-check issue. ([9edb645](https://github.com/US-EPA-CAMD/easey-common/commit/9edb645140315399768af9a5b34dab5640701e76))

## [21.1.6](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.5...v21.1.6) (2025-05-29)


### Bug Fixes

* resolve issue with message format ([8110484](https://github.com/US-EPA-CAMD/easey-common/commit/81104846fb8f8089730f298f278d1cdb53891a72))

## [21.1.5](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.4...v21.1.5) (2025-04-29)


### Bug Fixes

* added common health endpoint module ([e7e8db4](https://github.com/US-EPA-CAMD/easey-common/commit/e7e8db4a9cdf2953da2f14bcc4588c3f3f7cfcdf))

## [21.1.4](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.3...v21.1.4) (2025-04-28)


### Bug Fixes

* updated dependencies ([0a357d8](https://github.com/US-EPA-CAMD/easey-common/commit/0a357d8f0b9509c114b037128471cdf94562f929))

## [21.1.3](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.2...v21.1.3) (2025-04-28)


### Bug Fixes

* updated dependencies ([d6604bb](https://github.com/US-EPA-CAMD/easey-common/commit/d6604bb56d6cc1b85cc656d961633a31cb059630))

## [21.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.1...v21.1.2) (2025-04-25)


### Bug Fixes

* added auditlog method ([050d837](https://github.com/US-EPA-CAMD/easey-common/commit/050d8373cfb23573c2df048e7b769de57970ea4f))
* remove characters outside of JSON in audit event logs ([f80b324](https://github.com/US-EPA-CAMD/easey-common/commit/f80b32483e5be50f884229d410f7204ca67d057a))

## [21.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v21.1.0...v21.1.1) (2025-04-17)


### Bug Fixes

* added a method that creates a runtime DTO class compatible with Swagger documentation for endpoints that return an array of items inside a standardized response wrapper (ArrayResponse). ([3c76634](https://github.com/US-EPA-CAMD/easey-common/commit/3c76634a91abdab4a580d0af675a6998351e28e1))

# [21.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v21.0.0...v21.1.0) (2025-04-17)


### Bug Fixes

* **6515:** updated several property metadata examples ([0390d5b](https://github.com/US-EPA-CAMD/easey-common/commit/0390d5b71fd3b4e818eb4023270f5897407d71ee))


### Features

* **6515:** added common utility functions ([cfaaa84](https://github.com/US-EPA-CAMD/easey-common/commit/cfaaa847b8d65748d344a8f3dd35532d50099df8))
* **6515:** added property metadata for MATS Data Submission DTO ([a3408fb](https://github.com/US-EPA-CAMD/easey-common/commit/a3408fb0cec30e1e0a70430bc3f56ea2365018b0))

# [21.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v20.0.0...v21.0.0) (2025-04-11)


### Bug Fixes

* updated version of types/node to node 20 ([41abae1](https://github.com/US-EPA-CAMD/easey-common/commit/41abae1f11c323e9e9698406c9c06464fd5daa5a))


* Merge pull request #208 from US-EPA-CAMD/feature/#6628-upgrade-nestjs ([ad634b3](https://github.com/US-EPA-CAMD/easey-common/commit/ad634b34999d6f5b38a85a17342e1a909b97635d)), closes [#208](https://github.com/US-EPA-CAMD/easey-common/issues/208) [US-EPA-CAMD/feature/#6628](https://github.com/US-EPA-CAMD/feature//issues/6628)


### BREAKING CHANGES

* upgraded NestJS to version 11 and Express to 5

# [20.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.9...v20.0.0) (2025-04-10)


* Merge pull request #206 from US-EPA-CAMD/feature/#6628-upgrade-nestjs ([f20c18b](https://github.com/US-EPA-CAMD/easey-common/commit/f20c18b26a9a4e9e9cc1f664d1d26d49a35d0007)), closes [#206](https://github.com/US-EPA-CAMD/easey-common/issues/206) [US-EPA-CAMD/feature/#6628](https://github.com/US-EPA-CAMD/feature//issues/6628)


### BREAKING CHANGES

* upgraded NestJS to version 11 and Express to 5

## [19.0.9](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.8...v19.0.9) (2025-02-20)


### Bug Fixes

* disable Strict-Transport-Security from helmet ([23a4a52](https://github.com/US-EPA-CAMD/easey-common/commit/23a4a52d8a0c96e26f3456fa8d573cc26d1bdbf1))

## [19.0.8](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.7...v19.0.8) (2025-02-10)


### Bug Fixes

* **#6443:** update unauthorized response handling ([0e3bc90](https://github.com/US-EPA-CAMD/easey-common/commit/0e3bc90b3d6996053310fd5a2534889651da18ff)), closes [#6443](https://github.com/US-EPA-CAMD/easey-common/issues/6443)

## [19.0.7](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.6...v19.0.7) (2025-01-22)


### Bug Fixes

* Renamed data to items to avoid data.data references. ([d04555c](https://github.com/US-EPA-CAMD/easey-common/commit/d04555ce2e72cd3e8922f2f1ae5b6503292541bd))

## [19.0.6](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.5...v19.0.6) (2025-01-22)


### Bug Fixes

* Added ArrayResponse interface to support returning an object that has an array object instead of returning the array directly in API calls (prevents JSON hijacking attempts) ([2a79b4e](https://github.com/US-EPA-CAMD/easey-common/commit/2a79b4efb16c88e44a0b74baf3aa7d0de968ddfc))

## [19.0.5](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.4...v19.0.5) (2025-01-03)


### Bug Fixes

* implement matchesRegex and isInRange ([32384cb](https://github.com/US-EPA-CAMD/easey-common/commit/32384cbec27aff41b1138149b9f4f30b0969cf75))

## [19.0.4](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.3...v19.0.4) (2025-01-03)


### Bug Fixes

* filter out debug logs ([0861e81](https://github.com/US-EPA-CAMD/easey-common/commit/0861e81e293003dbaa9580959ae0a3c841a3e1a3))
* filter out debug logs in upper environments ([649353e](https://github.com/US-EPA-CAMD/easey-common/commit/649353e0eba1ae2c7c8883c5ac30b308682f69fe))

## [19.0.3](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.2...v19.0.3) (2024-12-20)


### Bug Fixes

* Corrected defect where decorators that depend on environment variables did not work when placed in easey-common ([930b724](https://github.com/US-EPA-CAMD/easey-common/commit/930b7241cad9f4b144868957e2832d4a9e25b185))

## [19.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.1...v19.0.2) (2024-12-18)


### Bug Fixes

* now passing correct app.env parameter to getConfigValue call. ([376c1b4](https://github.com/US-EPA-CAMD/easey-common/commit/376c1b48ed659b016296a98737272472b1870eba))

## [19.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v19.0.0...v19.0.1) (2024-12-18)


### Bug Fixes

* **6419:** type error in the CheckCatalogService ([4af1692](https://github.com/US-EPA-CAMD/easey-common/commit/4af1692a79c775a3134b7c79c963385c47d1e3ad))

# [19.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.6...v19.0.0) (2024-12-17)


### Bug Fixes

* **#6416-inputvalidator:** to Improve: ([bde1921](https://github.com/US-EPA-CAMD/easey-common/commit/bde19210ed078c4e06d224fbb2644fdbe75b3ac2)), closes [#6416](https://github.com/US-EPA-CAMD/easey-common/issues/6416) [Fix/#6416](https://github.com/US-EPA-CAMD/easey-common/issues/6416)
* imporve input validation ([ce4ce0a](https://github.com/US-EPA-CAMD/easey-common/commit/ce4ce0a79eac79d90ec2a6cc441be6f031bfded1))
* improve Input Validator ([27395ac](https://github.com/US-EPA-CAMD/easey-common/commit/27395ac51b28c38fcab00012b34f115a2e453d59)), closes [#6416](https://github.com/US-EPA-CAMD/easey-common/issues/6416)
* **input validation, error-handling, testing, build:** to improve input validation & error-handling ([d2932a6](https://github.com/US-EPA-CAMD/easey-common/commit/d2932a643f395ef2467581ad39cc8467109cec92)), closes [Fix-#6416](https://github.com/Fix-/issues/6416) [#6417](https://github.com/US-EPA-CAMD/easey-common/issues/6417) [#6418](https://github.com/US-EPA-CAMD/easey-common/issues/6418) [#6419](https://github.com/US-EPA-CAMD/easey-common/issues/6419)
* **input validator:** improve-Input Validation, Error-handling & logging & complete test suit ([6aeeedd](https://github.com/US-EPA-CAMD/easey-common/commit/6aeeedd6659f8856a20702e3c93a174201bdb214)), closes [#6416](https://github.com/US-EPA-CAMD/easey-common/issues/6416)
* removed extra brace, optional parameters in function signature ([41f0fe3](https://github.com/US-EPA-CAMD/easey-common/commit/41f0fe356b0bbccc5542563f7164ef1f71f2ef50))
* to imporve Input Validation logic ([5299be8](https://github.com/US-EPA-CAMD/easey-common/commit/5299be8bbd7a4b09e703326210fc7785e65f4f43)), closes [#6416](https://github.com/US-EPA-CAMD/easey-common/issues/6416)


### BREAKING CHANGES

* **input validation, error-handling, testing, build:** Changed the parameters of return type

## [18.1.6](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.5...v18.1.6) (2024-12-17)


### Bug Fixes

* auditlog get value from inside the object ([85007a3](https://github.com/US-EPA-CAMD/easey-common/commit/85007a3a161811d6dc6face82541ce887f22dd93))
* update audit log generic error response ([c936bb3](https://github.com/US-EPA-CAMD/easey-common/commit/c936bb320ee1c27c4023794df793b04fd0ed511a))

## [18.1.5](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.4...v18.1.5) (2024-12-12)


### Bug Fixes

* adjusted swagger docorators to only include common decorators ([9537030](https://github.com/US-EPA-CAMD/easey-common/commit/95370308c888088f9b9d5c6c75fa3b75eb1fea3c))

## [18.1.4](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.3...v18.1.4) (2024-12-12)


### Bug Fixes

* added more swagger docorators. Added documentation in README on how to test locally. ([6b580d1](https://github.com/US-EPA-CAMD/easey-common/commit/6b580d1018987df221a389657d32e11968bab970))

## [18.1.3](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.2...v18.1.3) (2024-12-12)


### Bug Fixes

* add swagger decorator definitions for API visibility control (make APIs visible or hide them from the swagger page) ([fe7b4ad](https://github.com/US-EPA-CAMD/easey-common/commit/fe7b4ad431c9c4a29150bd7c2ce193b183f3b38d))

## [18.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.1...v18.1.2) (2024-12-09)


### Bug Fixes

* **5995:** type bug in roles guard ([53239af](https://github.com/US-EPA-CAMD/easey-common/commit/53239af3b803ef2b639ac3ca8088c81b0f6fb23d))

## [18.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v18.1.0...v18.1.1) (2024-12-09)


### Bug Fixes

* add apikey validation ([1509650](https://github.com/US-EPA-CAMD/easey-common/commit/1509650184b87711313e9467fa4ebd937fedf80b))
* authHeader validation remove ([1046778](https://github.com/US-EPA-CAMD/easey-common/commit/104677862ecc200058779ad7592aa37809d03bca))
* maintenance middleware added ([3a23295](https://github.com/US-EPA-CAMD/easey-common/commit/3a232953c7ec6e8ee108e83b24726ecb193ae4f7))
* remove api_key check ([a0e4139](https://github.com/US-EPA-CAMD/easey-common/commit/a0e41391681acc81c1324ceacadd7aab2dd4effc))

# [18.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v18.0.0...v18.1.0) (2024-12-06)


### Features

* updated a metadata example ([6253dee](https://github.com/US-EPA-CAMD/easey-common/commit/6253deebfeba551c57eaf0b935b71a388e22d986))

## [17.8.2](https://github.com/US-EPA-CAMD/easey-common/compare/v17.8.1...v17.8.2) (2024-11-15)


### Bug Fixes

* moreInfo updated ([422febd](https://github.com/US-EPA-CAMD/easey-common/commit/422febdcee1f75d23effbb4df44d8b97451a72c3))
* update the filterRequestparam condition ([93fa6e8](https://github.com/US-EPA-CAMD/easey-common/commit/93fa6e86ecaaf5080df5e8abb8c6136dbdd19c3a))
* updated with inFields and query,body,params ([efb8fe3](https://github.com/US-EPA-CAMD/easey-common/commit/efb8fe37053f23b05c55343e2ec3b47726cbd7b0))

## [17.8.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.8.0...v17.8.1) (2024-11-13)


### Bug Fixes

* fix ip address and json stringify message ([b07d866](https://github.com/US-EPA-CAMD/easey-common/commit/b07d866f68aa0e1350a3254c824cd723a2c902ef))

# [17.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.7.4...v17.8.0) (2024-11-06)


### Features

* **6246:** added controller classname to logging interceptor ([e9a8df9](https://github.com/US-EPA-CAMD/easey-common/commit/e9a8df95de67574f44b6f57f671f9bf216bb7f02))
* **6426:** added AuditLog wrapper decorator ([c03bf3a](https://github.com/US-EPA-CAMD/easey-common/commit/c03bf3a34c9937d75ddc6456ffa6a4aee596415e))

## [17.7.4](https://github.com/US-EPA-CAMD/easey-common/compare/v17.7.3...v17.7.4) (2024-10-23)


### Bug Fixes

* fix loggin interceptor ([79d3d13](https://github.com/US-EPA-CAMD/easey-common/commit/79d3d13aee4e2df12b0bfa0ec09ca00a141e6af8))

## [17.7.3](https://github.com/US-EPA-CAMD/easey-common/compare/v17.7.2...v17.7.3) (2024-10-20)


### Bug Fixes

* added logger interception ([b4b194d](https://github.com/US-EPA-CAMD/easey-common/commit/b4b194d0e10101c0e78881ab7fe985fa44402faa))

## [17.7.2](https://github.com/US-EPA-CAMD/easey-common/compare/v17.7.1...v17.7.2) (2024-09-25)


### Bug Fixes

* added version for monitorPlanDTO ([90c42f9](https://github.com/US-EPA-CAMD/easey-common/commit/90c42f9798acb0b48fd816e44c803531ee9a7f04)), closes [#6339](https://github.com/US-EPA-CAMD/easey-common/issues/6339)

## [17.7.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.7.0...v17.7.1) (2024-09-11)


### Bug Fixes

* **6386:** passed the correct value to validator 'findOption' functions ([9879fb9](https://github.com/US-EPA-CAMD/easey-common/commit/9879fb952281deafcd9963363fff5d5c99b247de))

# [17.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.6.0...v17.7.0) (2024-09-10)


### Features

* added propertyMetadata to support tickets 6233 and 6342 ([8aabb83](https://github.com/US-EPA-CAMD/easey-common/commit/8aabb831dbb6f9085bbf4d6cef7ceb7e13686e3a))

# [17.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.5.2...v17.6.0) (2024-09-06)


### Features

* added propertyMetadata to support tickets 6233 and 6342 ([ee1b366](https://github.com/US-EPA-CAMD/easey-common/commit/ee1b36673654822bc024d3653e0d2714f144af2f))

## [17.5.2](https://github.com/US-EPA-CAMD/easey-common/compare/v17.5.1...v17.5.2) (2024-08-19)


### Bug Fixes

* **5995:** issue with Logger debug method, removed CancelTransactionException ([c87b0ea](https://github.com/US-EPA-CAMD/easey-common/commit/c87b0eaeea8fe5385d94309f09b1f31d3a398f12))

## [17.5.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.5.0...v17.5.1) (2024-08-16)


### Bug Fixes

* numberOfTraversePointsWaf to numberOfTraversePointsWAF ([755ccaa](https://github.com/US-EPA-CAMD/easey-common/commit/755ccaabecad2cc24372f7c110cb229648b516b2))

# [17.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.4.2...v17.5.0) (2024-08-08)


### Bug Fixes

* **5995:** fixed entity relation ([ca9e9c8](https://github.com/US-EPA-CAMD/easey-common/commit/ca9e9c820749ee7346ea5cf8ac8c0b0088edbfde))
* **5995:** logger syntax errors ([957162d](https://github.com/US-EPA-CAMD/easey-common/commit/957162da193a11eed0cda1b1bd5bd90c115e276d))
* **5995:** updated Logger file write behavior ([c1250a8](https://github.com/US-EPA-CAMD/easey-common/commit/c1250a8760fec5bc1443111c6c11bbe021fc7658))
* removed colorization from JSON that is destined for a file ([217c2f0](https://github.com/US-EPA-CAMD/easey-common/commit/217c2f0ea9f88ad1a908358f55045a58c15c2c5d))


### Features

* **5995:** added common entities, maps, and dtos ([4fd1070](https://github.com/US-EPA-CAMD/easey-common/commit/4fd10708dcb4a7b576f892bf00979092dfc96232))
* **5995:** added custom exception ([21e0630](https://github.com/US-EPA-CAMD/easey-common/commit/21e06302b2dd2f6c9cf014f4a1dcb6202bc243e8))
* **5995:** updated property metadata ([00b9867](https://github.com/US-EPA-CAMD/easey-common/commit/00b9867ebabddc5c1fcc3f73d94bcc047b0fc59f))
* added ability to define custom log file and log level or file ([f639ba1](https://github.com/US-EPA-CAMD/easey-common/commit/f639ba14e45ddd51461e6453d8d8e6275506f415))
* updated Logger to allow for optionally writing logs to file ([f0d69d1](https://github.com/US-EPA-CAMD/easey-common/commit/f0d69d158cf7bb1e6092cf52af91d45f4074c800))


### Reverts

* **5995:** added back root index ([8bc058c](https://github.com/US-EPA-CAMD/easey-common/commit/8bc058cd4c4c8a00f8759635068aaf84efc41edf))
* **5995:** removed previously added maps and dtos ([b06da7f](https://github.com/US-EPA-CAMD/easey-common/commit/b06da7f0176fd210f2b69d839965a316a4e39214))

## [17.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v17.4.1...v17.4.2) (2024-07-01)


### Bug Fixes

* in bulk-load-stream added reject function in the finised Promise ([cc3d373](https://github.com/US-EPA-CAMD/easey-common/commit/cc3d37386479617528eed36df5c77a983510968a))

## [17.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.4.0...v17.4.1) (2024-05-31)


### Bug Fixes

* **6185:** account for potentially null values with IsNull() helper ([a785097](https://github.com/US-EPA-CAMD/easey-common/commit/a78509767b5cc1e35b2f35045b2bc99d350e3f5b))

# [17.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.3.1...v17.4.0) (2024-05-21)


### Bug Fixes

* **6215:** updated a comment ([01017ad](https://github.com/US-EPA-CAMD/easey-common/commit/01017add2d2b3055abb3a5b08865ab6c83c7ee86))


### Features

* **6215:** added 'UserRole' enum, updated role logic ([c3cdc09](https://github.com/US-EPA-CAMD/easey-common/commit/c3cdc09e40a659a5ed3554b4ef57bdc73c15551a))

## [17.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.3.0...v17.3.1) (2024-04-17)


### Bug Fixes

* reverted default behavior of IsValidCode ([411b67b](https://github.com/US-EPA-CAMD/easey-common/commit/411b67b4729256867f1fb1022a0216edc9f736df))

# [17.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.12...v17.3.0) (2024-04-16)


### Bug Fixes

* fixed issue with ConnectionService ([d44bdf2](https://github.com/US-EPA-CAMD/easey-common/commit/d44bdf29b47a34785018d7694a2085d2f8e1cdf3))


### Features

* added additional common pipes ([644fc25](https://github.com/US-EPA-CAMD/easey-common/commit/644fc25a10618dee67b45e716d530c309d9e0d86))
* added IsValidCodes pipe ([f8da43d](https://github.com/US-EPA-CAMD/easey-common/commit/f8da43d7214ab5dca4cbc4851d6919f365815010))
* added simple connection service ([43d5a62](https://github.com/US-EPA-CAMD/easey-common/commit/43d5a62693dc4be9635845454a1dccd3781a6c2d))
* removed duplication in pipes, added missing packages ([46f1d6b](https://github.com/US-EPA-CAMD/easey-common/commit/46f1d6b6f39a8dfbfba195983ba4797b6f3def24))


### Reverts

* Revert "feat: added custom CheckCatalogService validator pipes" ([256e277](https://github.com/US-EPA-CAMD/easey-common/commit/256e2773f982605a53c928d59e3ff62a718c383b))
* Revert "refactor: generalize formatting validators" ([94b5c86](https://github.com/US-EPA-CAMD/easey-common/commit/94b5c864759f90f3e240d2ab57e5cd7c04b78162))
* added back tests, static function ([16cf0d6](https://github.com/US-EPA-CAMD/easey-common/commit/16cf0d6932915f0f3402fa6c93f517e01b92c683))

## [17.2.12](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.11...v17.2.12) (2024-03-25)


### Bug Fixes

* **#6102:** addressed preparer role permissions edge case ([360f82d](https://github.com/US-EPA-CAMD/easey-common/commit/360f82db2c86e0f80c9b78c486d8ae50f788841f)), closes [#6102](https://github.com/US-EPA-CAMD/easey-common/issues/6102)


### Reverts

* **#6102:** added back a console log ([7e7872c](https://github.com/US-EPA-CAMD/easey-common/commit/7e7872c9483758ea3147b88a76a250ace48dc4b0)), closes [#6102](https://github.com/US-EPA-CAMD/easey-common/issues/6102)

## [17.2.11](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.10...v17.2.11) (2024-02-22)


### Bug Fixes

* fix the import issue in emissions API ([12e0e8a](https://github.com/US-EPA-CAMD/easey-common/commit/12e0e8afbb1ec5ea5c73869e2ce7889a8d705f1b))

## [17.2.9](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.8...v17.2.9) (2023-12-12)


### Bug Fixes

* **stream service:** tls/ssl ca cert not loading properly ([a17c35b](https://github.com/US-EPA-CAMD/easey-common/commit/a17c35bca0ae54f71beba23dd06d328edd5300a1))

## [17.2.8](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.7...v17.2.8) (2023-11-27)


### Bug Fixes

* fix to param check in role guard ([01b93ff](https://github.com/US-EPA-CAMD/easey-common/commit/01b93ff8e68865cf8c4cc89f3f688411fff6c878))

## [17.2.7](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.6...v17.2.7) (2023-11-20)


### Bug Fixes

* fix to check if PEM cert exists before setting property ([9d2365c](https://github.com/US-EPA-CAMD/easey-common/commit/9d2365c6001b3f581fe8c28699cd7240446ceefb))

## [17.2.6](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.5...v17.2.6) (2023-11-20)


### Bug Fixes

* added a fix to the path lookup ([fbefa89](https://github.com/US-EPA-CAMD/easey-common/commit/fbefa898d572cad07d5632f222a12f9f5f66b6ee))

## [17.2.5](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.4...v17.2.5) (2023-11-20)


### Bug Fixes

* added ssl connection ability to pg pool ([3cc0f27](https://github.com/US-EPA-CAMD/easey-common/commit/3cc0f279c03f75b403f0dbd5138d13b85da53eae))
* fix directory look up on pem file ([98f8fe1](https://github.com/US-EPA-CAMD/easey-common/commit/98f8fe113c078540216ebdff96579953d347e330))

## [17.2.4](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.3...v17.2.4) (2023-11-16)


### Bug Fixes

* added support for admin role check ([7a42865](https://github.com/US-EPA-CAMD/easey-common/commit/7a42865f476485e7e47660f0860898957e20ac42))

## [17.2.3](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.2...v17.2.3) (2023-11-15)


### Bug Fixes

* fix EvalSubmit enforce flag ([2bee0de](https://github.com/US-EPA-CAMD/easey-common/commit/2bee0de71a097e92c6dbe7d43fe207169e85891e))

## [17.2.2](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.1...v17.2.2) (2023-11-15)


### Bug Fixes

* added support for get endpoints to function without eval/submit permissions ([4316e77](https://github.com/US-EPA-CAMD/easey-common/commit/4316e773b25f26a6ebc3e5247e9c5a93fae2d865))

## [17.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v17.2.0...v17.2.1) (2023-11-14)


### Bug Fixes

* fix to rebuild ([9e61d1d](https://github.com/US-EPA-CAMD/easey-common/commit/9e61d1d3926d27bb90fff26f02f4c2b8b4750c82))

# [17.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.1.0...v17.2.0) (2023-11-14)


### Bug Fixes

* removed broken test coverage ([422fe95](https://github.com/US-EPA-CAMD/easey-common/commit/422fe95a72fb33af73688983604a09454d36905b))


### Features

* added role / facility authorization to role guard ([ea23705](https://github.com/US-EPA-CAMD/easey-common/commit/ea23705c287beaaebea28f3de7b1e6d57eb4503e))

# [17.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v17.0.0...v17.1.0) (2023-11-02)


### Features

* **db.config:** added db service env var ([6aa7ba8](https://github.com/US-EPA-CAMD/easey-common/commit/6aa7ba8737e8651326d588cf2b341daf1fa4620a))

# [17.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.13.0...v17.0.0) (2023-10-24)


### Features

* upgraded node to version 20.8.x ([3b5bb81](https://github.com/US-EPA-CAMD/easey-common/commit/3b5bb81f5903b24f22aeccf3d5a509e410adb513))


### BREAKING CHANGES

* Upgrade Node to version 20.8.x

# [16.13.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.12.0...v16.13.0) (2023-10-24)


### Bug Fixes

* added new program code ([a9c4417](https://github.com/US-EPA-CAMD/easey-common/commit/a9c44172275d107bc1bde1fc2480627c8ba2edfd))


### Features

* added CSOSG2E code to program filter ([742ee30](https://github.com/US-EPA-CAMD/easey-common/commit/742ee30616d6480df1d1d00c4d371fec7f0b0385))

# [16.12.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.11.0...v16.12.0) (2023-10-17)


### Features

* **error messages:** update max decimal places error message ([1be4dbe](https://github.com/US-EPA-CAMD/easey-common/commit/1be4dbefc5e29bfdb2ce834f665fe6433b7c965e))

# [16.11.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.10.1...v16.11.0) (2023-10-17)


### Features

* **error messages:** updated error messages ([a321d75](https://github.com/US-EPA-CAMD/easey-common/commit/a321d7542f67ff9bcf5b978bb0128d1630ca617d))

## [16.10.1](https://github.com/US-EPA-CAMD/easey-common/compare/v16.10.0...v16.10.1) (2023-10-03)


### Bug Fixes

* create a new version release ([f4844f7](https://github.com/US-EPA-CAMD/easey-common/commit/f4844f7f931e1191d7708dcc9dd08773e61c023e))

# [16.10.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.9.0...v16.10.0) (2023-09-08)


### Features

* add MatchesRegex Pipe ([d545567](https://github.com/US-EPA-CAMD/easey-common/commit/d5455672fd2e5316d817aba27a81d9e863a316e9))

# [16.9.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.8.1...v16.9.0) (2023-09-07)


### Features

* add monitorSpanDTOScaleTransitionPoint property metadata ([20f2239](https://github.com/US-EPA-CAMD/easey-common/commit/20f223901e4a08e22ffec2d25e12fa013964f322))

## [16.8.1](https://github.com/US-EPA-CAMD/easey-common/compare/v16.8.0...v16.8.1) (2023-09-05)


### Bug Fixes

* add the fix for export ([759317e](https://github.com/US-EPA-CAMD/easey-common/commit/759317e6c83245432c4b6c0b0b7e2bb763994e16))

# [16.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.7.0...v16.8.0) (2023-09-05)


### Features

* add DB Lookup pipe ([c6ad72b](https://github.com/US-EPA-CAMD/easey-common/commit/c6ad72bcbecab383776fa26a80ecb494632be861))

# [16.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.6.0...v16.7.0) (2023-08-31)


### Features

* add property-metadata ([9c7ba7a](https://github.com/US-EPA-CAMD/easey-common/commit/9c7ba7a6fe07c90b6d80718421133d29f0a1b2f8))

# [16.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.5.0...v16.6.0) (2023-08-17)


### Features

* **exclude params:** add unit_id to  exclude params ([a2bae80](https://github.com/US-EPA-CAMD/easey-common/commit/a2bae8007c904cf257c6b6a381bd1a63f591a2d8))

# [16.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.4.0...v16.5.0) (2023-08-14)


### Features

* **apportioned emissions:** add unit_id exclude params ([626ff11](https://github.com/US-EPA-CAMD/easey-common/commit/626ff118fd52109dc0db7cd23f839d81b82c5efb))

# [16.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.10...v16.4.0) (2023-08-08)


### Features

* **property-metadata:** add unit_id to property metadata ([bcae1fd](https://github.com/US-EPA-CAMD/easey-common/commit/bcae1fd7e595ce646e382d28909bd35f3daebafc))

## [16.3.10](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.9...v16.3.10) (2023-08-03)


### Bug Fixes

* add property metadata for qa maintainance ([d73afbf](https://github.com/US-EPA-CAMD/easey-common/commit/d73afbf0d1f2f13c8815795d4ffd0b67ba037e71))

## [16.3.9](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.8...v16.3.9) (2023-08-02)


### Bug Fixes

* add more property metadatas ([8734296](https://github.com/US-EPA-CAMD/easey-common/commit/873429669efc3956a4eb0528ee1f3a589dc76da1))

## [16.3.8](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.7...v16.3.8) (2023-07-26)


### Bug Fixes

* patch to security ([41d7b8d](https://github.com/US-EPA-CAMD/easey-common/commit/41d7b8df580c5b4489db32c33c1fdf82c7a92010))

## [16.3.7](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.6...v16.3.7) (2023-07-25)


### Bug Fixes

* added fix to change the way error messages are returned in non-prod vs prod envs ([7238284](https://github.com/US-EPA-CAMD/easey-common/commit/72382848e778c5cbbc041ab889d0e5eaa7759b15))

## [16.3.6](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.5...v16.3.6) (2023-07-20)


### Bug Fixes

* added ability to add objects to json response ([579ead1](https://github.com/US-EPA-CAMD/easey-common/commit/579ead1413c41a7701b16faac8710d254a25ecf3))

## [16.3.5](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.4...v16.3.5) (2023-07-11)


### Bug Fixes

* fix to return class-validate errors as list ([56c5c1d](https://github.com/US-EPA-CAMD/easey-common/commit/56c5c1d1171a6f2d2845e2a486a067e4b62bd710))

## [16.3.4](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.3...v16.3.4) (2023-07-10)


### Bug Fixes

* removed log formatting ([e3ce619](https://github.com/US-EPA-CAMD/easey-common/commit/e3ce6192083db6af38e35a0e13982430b0f892f3))

## [16.3.3](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.2...v16.3.3) (2023-07-10)


### Bug Fixes

* context for validation errors ([d6c2ac6](https://github.com/US-EPA-CAMD/easey-common/commit/d6c2ac6de3c2ced99953b1c947bdc2d3f196b020))

## [16.3.2](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.1...v16.3.2) (2023-07-10)


### Bug Fixes

* formatting for errors ([c9e2cb4](https://github.com/US-EPA-CAMD/easey-common/commit/c9e2cb4252f460e808a3d6c9a8a0aa6556e7646c))

## [16.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v16.3.0...v16.3.1) (2023-07-10)


### Bug Fixes

* fix to file reference ([b9e97a5](https://github.com/US-EPA-CAMD/easey-common/commit/b9e97a5e5911d31721bb56ab43e31cf8738a69cd))

# [16.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.2.1...v16.3.0) (2023-07-10)


### Features

* logging for validator ([8154377](https://github.com/US-EPA-CAMD/easey-common/commit/81543771bdfc489b2f3d9d71ec0c129d8547a01d))

## [16.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v16.2.0...v16.2.1) (2023-07-06)


### Bug Fixes

* revert easey-exception changes and fix code formatting ([6d5a62d](https://github.com/US-EPA-CAMD/easey-common/commit/6d5a62d6ec440ef9da4297c013f1b59233de9739))

# [16.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.1.0...v16.2.0) (2023-07-05)


### Features

* update easeyException to accept string error message ([6956bfb](https://github.com/US-EPA-CAMD/easey-common/commit/6956bfb5cd9b4504236f7612818334ac611c9aa1))

# [16.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v16.0.3...v16.1.0) (2023-07-05)


### Features

* add cpms qualification property metadata ([3ea4d8a](https://github.com/US-EPA-CAMD/easey-common/commit/3ea4d8a45419d6704d0905b62753648c249d8e39))

## [16.0.3](https://github.com/US-EPA-CAMD/easey-common/compare/v16.0.2...v16.0.3) (2023-06-19)


### Bug Fixes

* added config service as provider ([c8a75b2](https://github.com/US-EPA-CAMD/easey-common/commit/c8a75b251ebdc0d266cbc3a977bd1df498e5fd30))

## [16.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v16.0.1...v16.0.2) (2023-06-16)


### Bug Fixes

* configure internal logger to use the custom implementation ([620a260](https://github.com/US-EPA-CAMD/easey-common/commit/620a260e374d40ac1d9b8f6e7faa0876728dde7f))

## [16.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v16.0.0...v16.0.1) (2023-06-16)


### Bug Fixes

* fix to log all errors ([e809a52](https://github.com/US-EPA-CAMD/easey-common/commit/e809a527bbb3b45fcd4cf7289967be93b69d94fd))

# [16.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.9.1...v16.0.0) (2023-06-16)


### Features

* refactored the logger to use ExceptionFilters ([838cfdd](https://github.com/US-EPA-CAMD/easey-common/commit/838cfdd196da490b78c3e5e154919332c7fdef01))


### BREAKING CHANGES

* Renamed the LoggingException to EaseyException, and changed its input type to take
in an Error

## [15.9.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.9.0...v15.9.1) (2023-06-15)


### Bug Fixes

* removed object type in LoggingException message ([d8e5cea](https://github.com/US-EPA-CAMD/easey-common/commit/d8e5ceadc917182eca9e3f81098052326ffae326))

# [15.9.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.8.1...v15.9.0) (2023-05-02)


### Features

* **functions:** added currentDateTime function ([accda0d](https://github.com/US-EPA-CAMD/easey-common/commit/accda0d896ee7c5d176c7119ff0358c2bf3ac0fd))

## [15.8.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.8.0...v15.8.1) (2023-05-01)


### Bug Fixes

* made bulk load pool size configurable ([43bd88b](https://github.com/US-EPA-CAMD/easey-common/commit/43bd88b020ad8398b6c07042806e65cdbb8b9bc4))

# [15.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.7.4...v15.8.0) (2023-04-30)


### Features

* **bulk load:** support to specify delimiter on bulk load ([fbf72b5](https://github.com/US-EPA-CAMD/easey-common/commit/fbf72b507c3097319e4273ef50ea371e603a895a))

## [15.7.4](https://github.com/US-EPA-CAMD/easey-common/compare/v15.7.3...v15.7.4) (2023-04-30)


### Bug Fixes

* **bulk-load:** changing bulk load stream to use pipe delimiter ([dce6b9c](https://github.com/US-EPA-CAMD/easey-common/commit/dce6b9cd2783b7d38ec0378879664aa2012925d8))

## [15.7.3](https://github.com/US-EPA-CAMD/easey-common/compare/v15.7.2...v15.7.3) (2023-04-25)


### Bug Fixes

* increased performance of import role guard ([4a5e41d](https://github.com/US-EPA-CAMD/easey-common/commit/4a5e41d356e677ee1a6837b3a44e25c2e497a273))

## [15.7.2](https://github.com/US-EPA-CAMD/easey-common/compare/v15.7.1...v15.7.2) (2023-04-24)


### Bug Fixes

* added support for missing import sections ([421ab9f](https://github.com/US-EPA-CAMD/easey-common/commit/421ab9fdd76e4ec35abd3e3209f6dfa8af381afc))

## [15.7.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.7.0...v15.7.1) (2023-04-24)


### Bug Fixes

* cast look up based oris code ([3fc71e3](https://github.com/US-EPA-CAMD/easey-common/commit/3fc71e3ba827aac05715d7676aba8946fe3ad65d))

# [15.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.6.1...v15.7.0) (2023-04-24)


### Features

* added support for checking if a record is checked out ([cd440c0](https://github.com/US-EPA-CAMD/easey-common/commit/cd440c09a1d1a76d5e7a0f8558522ba211edf346))

## [15.6.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.6.0...v15.6.1) (2023-04-21)


### Bug Fixes

* **begin-end-dates-consistent.pipe.ts:** skip Begin/End Date Comparision if Required Field Missing ([fe19d11](https://github.com/US-EPA-CAMD/easey-common/commit/fe19d11e0a4e10d8a942c60dbc47b534035dc320))

# [15.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.5.2...v15.6.0) (2023-04-20)


### Features

* **adds begin/end date consistency validator:** adds Begin/End Date Consistency Validator ([c02465f](https://github.com/US-EPA-CAMD/easey-common/commit/c02465fcf773e3888689cbeef02b4774d12a2b3c))

## [15.5.2](https://github.com/US-EPA-CAMD/easey-common/compare/v15.5.1...v15.5.2) (2023-04-18)


### Bug Fixes

* resolution of xml2js ([e3ef874](https://github.com/US-EPA-CAMD/easey-common/commit/e3ef874e7def177f8a57c74452047a4895f21b63))

## [15.5.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.5.0...v15.5.1) (2023-04-18)


### Bug Fixes

* fix to max and min pipe ([0d5b8f1](https://github.com/US-EPA-CAMD/easey-common/commit/0d5b8f1c588fe968ac2a55db91901f069ad3aa6b))

# [15.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.4.2...v15.5.0) (2023-04-14)


### Features

* added bulk load service ([4f10885](https://github.com/US-EPA-CAMD/easey-common/commit/4f108853ebc73d8524dfe5bb96b86d29c2f055c9))

## [15.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v15.4.1...v15.4.2) (2023-04-05)


### Bug Fixes

* fixed validate request auth ([f7f4607](https://github.com/US-EPA-CAMD/easey-common/commit/f7f460704582bc0c6b0d9c8c416c49e5b9ee3f39))

## [15.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.4.0...v15.4.1) (2023-04-05)


### Bug Fixes

* logging ([5038a3f](https://github.com/US-EPA-CAMD/easey-common/commit/5038a3f1b52ac3eeeab986333293adc0e91c68de))

# [15.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.3.0...v15.4.0) (2023-04-04)


### Features

* made common compatible with auth changes ([81e0be0](https://github.com/US-EPA-CAMD/easey-common/commit/81e0be0b224788a54ee1618ba7f427587e648c04))

# [15.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.2.0...v15.3.0) (2023-03-22)


### Features

* added dateToEstString utility function ([9314ad1](https://github.com/US-EPA-CAMD/easey-common/commit/9314ad16df632be9fbda5a975868595ff7438a44))

# [15.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.1.3...v15.2.0) (2023-03-21)


### Features

* **check catalog:** handling special cases ([a59fa88](https://github.com/US-EPA-CAMD/easey-common/commit/a59fa8876101ef0e1075b94ac1bb7f313e9363ca))

## [15.1.3](https://github.com/US-EPA-CAMD/easey-common/compare/v15.1.2...v15.1.3) (2023-03-17)


### Bug Fixes

* fix formatting ([4e1d331](https://github.com/US-EPA-CAMD/easey-common/commit/4e1d331a214a7ed3aef9c4efa17dfff4a68a0c34))

## [15.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v15.1.1...v15.1.2) (2023-03-08)


### Bug Fixes

* **revert to old helmet impl.:** reverted to import * as helmet from helmet ([9f8ae2f](https://github.com/US-EPA-CAMD/easey-common/commit/9f8ae2f384812dbe9b431b5ebb7343c4f993312c))

## [15.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v15.1.0...v15.1.1) (2023-03-07)


### Bug Fixes

* downgrade typeorm ([1868cfe](https://github.com/US-EPA-CAMD/easey-common/commit/1868cfe950a193eed9dd8ab35f9844fd560274ef))

# [15.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v15.0.0...v15.1.0) (2023-03-07)


### Features

* removed forbidden values false on transformer ([0e8d273](https://github.com/US-EPA-CAMD/easey-common/commit/0e8d2732d3536d43aabf1f4339a7cb4e7204e7a1))

# [15.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v14.4.0...v15.0.0) (2023-03-06)


### Features

* upgraded NestJs to 9.0 ([07d28f7](https://github.com/US-EPA-CAMD/easey-common/commit/07d28f7a10e0889f70825c183bf7252d7c47bdc5))


### BREAKING CHANGES

* Upgrade of nest will cause breaking changes to apps that are also not running 9.0

# [14.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v14.3.1...v14.4.0) (2023-03-02)


### Features

* add IsValidCode Pipe ([8fe60d7](https://github.com/US-EPA-CAMD/easey-common/commit/8fe60d73809baf72bb8d7e48152b2e2ca6adab52))
* add validationsArgs param to pipe ([8ea6141](https://github.com/US-EPA-CAMD/easey-common/commit/8ea614137be1e3a2d616979b672101ff562010d1))

## [14.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v14.3.0...v14.3.1) (2023-02-17)


### Bug Fixes

* fix to facilities when permissions are null ([e7f98a1](https://github.com/US-EPA-CAMD/easey-common/commit/e7f98a1842cc87649f5720555e45908fdee55e0c))

# [14.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v14.2.2...v14.3.0) (2023-02-17)


### Features

* added role guard query parameter support ([958c85e](https://github.com/US-EPA-CAMD/easey-common/commit/958c85e3b46cb652cf77737dd48d37e4301d3a64))

## [14.2.2](https://github.com/US-EPA-CAMD/easey-common/compare/v14.2.1...v14.2.2) (2023-02-07)


### Bug Fixes

* added possible null permissionSet ([eee5a3f](https://github.com/US-EPA-CAMD/easey-common/commit/eee5a3fbb0eaec21134235eb76d6d402f46f262d))

## [14.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v14.2.0...v14.2.1) (2023-02-06)


### Bug Fixes

* fixed role guard parsing issue ([09dd891](https://github.com/US-EPA-CAMD/easey-common/commit/09dd89172138787c2956a974b5ef41f1ae5e014d))

# [14.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v14.1.0...v14.2.0) (2023-02-03)


### Features

* added role guard enable config ([b67b30b](https://github.com/US-EPA-CAMD/easey-common/commit/b67b30b15e729343101ecca48446ca7f5979087a))

# [14.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v14.0.1...v14.1.0) (2023-02-02)


### Features

* added RoleGuard ([a995fd7](https://github.com/US-EPA-CAMD/easey-common/commit/a995fd74a4682b437cc5c0418d40748096ee6dd8))

## [14.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v14.0.0...v14.0.1) (2023-01-28)


### Bug Fixes

* **data dictionary:** fixing load path ([607ac35](https://github.com/US-EPA-CAMD/easey-common/commit/607ac35cc6ec1381513768d6166c8bc80bb360d3))

# [14.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v13.1.0...v14.0.0) (2023-01-28)


### Features

* **data dictionary:** updated data dictionary format and added enums ([75abff7](https://github.com/US-EPA-CAMD/easey-common/commit/75abff7980efa65e0e9d02d707807805348dbd03))


### BREAKING CHANGES

* **data dictionary:** updated to new format and added property key and override key enums

# [13.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v13.0.4...v13.1.0) (2023-01-26)


### Features

* **data dictionary:** fixed path loading issue to load from app root ([ae0b64c](https://github.com/US-EPA-CAMD/easey-common/commit/ae0b64c3326c3be6e5b983b04708c3f2da4f21c9))

## [13.0.4](https://github.com/US-EPA-CAMD/easey-common/compare/v13.0.3...v13.0.4) (2023-01-26)


### Bug Fixes

* **data dictionary:** working on path loading issue ([31edd86](https://github.com/US-EPA-CAMD/easey-common/commit/31edd8623d130df035b6745d5341c040c38525e0))

## [13.0.3](https://github.com/US-EPA-CAMD/easey-common/compare/v13.0.2...v13.0.3) (2023-01-26)


### Bug Fixes

* **data dictionary:** trying to figure out path issue ([594dcf6](https://github.com/US-EPA-CAMD/easey-common/commit/594dcf6d35b3192ed30c47d01f476a4840578e77))

## [13.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v13.0.1...v13.0.2) (2023-01-26)


### Bug Fixes

* **data dictionary:** changing path to load file from to be app root ([156884a](https://github.com/US-EPA-CAMD/easey-common/commit/156884ad73f651f2dc48819a8e60a5cb14ed5060))

## [13.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v13.0.0...v13.0.1) (2023-01-26)


### Bug Fixes

* **data dictionary:** correcting the path to load file from ([2c3304f](https://github.com/US-EPA-CAMD/easey-common/commit/2c3304f276f73573a098bdf08daaa4ba3b46ef32))

# [13.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v12.0.0...v13.0.0) (2023-01-25)


### Features

* **data dictionaey:** refactored data dictionary to be used more easily ([49186bd](https://github.com/US-EPA-CAMD/easey-common/commit/49186bdfdb37cde4daee05f775a254956dcea6de))


### BREAKING CHANGES

* **data dictionaey:** refactored data dictionary to be used more easily

# [12.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v11.2.2...v12.0.0) (2023-01-25)


### Bug Fixes

* **bug:** fixing usage of uuid in data dictionary service ([06e8578](https://github.com/US-EPA-CAMD/easey-common/commit/06e8578afb5187509d8a3509a5ca341079e21a9f))


### Features

* **data dictionary service:** added data dictionary service and methods ([86a9afe](https://github.com/US-EPA-CAMD/easey-common/commit/86a9afe09f72f7ea3bfb498f6e715e10754a60f4))


### BREAKING CHANGES

* **data dictionary service:** removed old data dictionary methods and added a service

## [11.2.2](https://github.com/US-EPA-CAMD/easey-common/compare/v11.2.1...v11.2.2) (2023-01-20)


### Bug Fixes

* update qa-cert-event property metadata ([f9bb0b5](https://github.com/US-EPA-CAMD/easey-common/commit/f9bb0b5fc458b7402cb04f7b4eb12dd03f97b9e3))

## [11.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v11.2.0...v11.2.1) (2023-01-20)


### Bug Fixes

* update metadata ([a91c8a0](https://github.com/US-EPA-CAMD/easey-common/commit/a91c8a0b74b6ac642853248da6d7fd1352b27e68))

# [11.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v11.1.1...v11.2.0) (2022-12-17)


### Features

* **api-config.service.ts:** added getEmissionsApi function to the ApiConfigService ([6c6e446](https://github.com/US-EPA-CAMD/easey-common/commit/6c6e4462af6d78d28596ab1928a5c06f33e960bc))

## [11.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v11.1.0...v11.1.1) (2022-12-16)


### Bug Fixes

* fix build issue ([557290d](https://github.com/US-EPA-CAMD/easey-common/commit/557290d0bab803bd0034d1758076d6bd332ebb94))
* made permissions an array ([faf8695](https://github.com/US-EPA-CAMD/easey-common/commit/faf8695daa6b6a27bad07ec7b21241823fd326ab))
* updated parseToken and CurrentUser to be consistent ([bc5f355](https://github.com/US-EPA-CAMD/easey-common/commit/bc5f355d6c3a8b278dc5b3036b47b04a168bd6a2))

# [11.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v11.0.2...v11.1.0) (2022-12-02)


### Features

* upgraded parseToken implementation ([91b4c44](https://github.com/US-EPA-CAMD/easey-common/commit/91b4c44a795222b69a44556521308331aea7a8a0))

## [11.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v11.0.1...v11.0.2) (2022-11-02)


### Bug Fixes

* update min and max pipes ([26505d2](https://github.com/US-EPA-CAMD/easey-common/commit/26505d25488784a1f35ef7ca332027d106a731ac))

## [11.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v11.0.0...v11.0.1) (2022-11-01)


### Bug Fixes

* fix min and Max pipes ([d3d9528](https://github.com/US-EPA-CAMD/easey-common/commit/d3d95288013471a87d8b94dffed0cbc4be88bb6c))

# [11.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.7.0...v11.0.0) (2022-10-28)


### Bug Fixes

* **validation pipes:** fixed IsInDateRange validation issue ([a32f5f8](https://github.com/US-EPA-CAMD/easey-common/commit/a32f5f8a3c7db9a41870de00ad420f4997359e43))


### BREAKING CHANGES

* **validation pipes:** IsInDateRange validation pipe no longer takes the 'currentDate' property as a
parameter

# [10.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.6.0...v10.7.0) (2022-10-28)


### Features

* add additional arguments to IsInRagePipe ([3ca93e9](https://github.com/US-EPA-CAMD/easey-common/commit/3ca93e9b4220ab0c9cb2122fd2ae36fd3cdda2fd))

# [10.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.5.0...v10.6.0) (2022-10-27)


### Features

* **excludable columns:** adding heatInputMeasureFlg and primaryRepInfo to excludable columns ([0c20e0e](https://github.com/US-EPA-CAMD/easey-common/commit/0c20e0eb8065f03d9e6d758bff37cd66d4386784))

# [10.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.4.2...v10.5.0) (2022-10-26)


### Features

* **property metadata:** added heatInputMeasureFlg and primaryRepInfo property metadata ([312a565](https://github.com/US-EPA-CAMD/easey-common/commit/312a565e0d855bb88eb55b20741d0e214316cb9d))

## [10.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v10.4.1...v10.4.2) (2022-10-26)


### Bug Fixes

* fix in-in-range pipe ([a86ed44](https://github.com/US-EPA-CAMD/easey-common/commit/a86ed448ca3e341ef837c595a9f66fff4f2daa89))

## [10.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v10.4.0...v10.4.1) (2022-10-14)


### Bug Fixes

* isInRange pipe bug fix ([f90f019](https://github.com/US-EPA-CAMD/easey-common/commit/f90f0197ef3c8e54cf2466d638ab16e1b46693a9))

# [10.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.3.1...v10.4.0) (2022-10-14)


### Features

* add pipe to validate email ([9cf22d0](https://github.com/US-EPA-CAMD/easey-common/commit/9cf22d0063fb1eff0aefea501b121f45d559f706))

## [10.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v10.3.0...v10.3.1) (2022-10-05)


### Bug Fixes

* fix bug for IsInRange Pipe ([0abbc47](https://github.com/US-EPA-CAMD/easey-common/commit/0abbc472ad25266bdf9705d6efacfa8eed3b1ff6))

# [10.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.2.0...v10.3.0) (2022-10-02)


### Features

* changed gateway guard to use the app.secretToken var from config.js ([b5f28ca](https://github.com/US-EPA-CAMD/easey-common/commit/b5f28cafee142db047c36c14e1be2ade0ad60ff8))

# [10.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.1.2...v10.2.0) (2022-10-01)


### Features

* changed mdm validation error messages to use standard code table format ([73dc658](https://github.com/US-EPA-CAMD/easey-common/commit/73dc658e277b55239adef77ee4861c94cf000085))

## [10.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v10.1.1...v10.1.2) (2022-10-01)


### Bug Fixes

* changed mdm urls to fit the new standard code table format ([5bddf0b](https://github.com/US-EPA-CAMD/easey-common/commit/5bddf0bcfae94c2cc8c8a11cca668b894d0f1c1b))

## [10.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v10.1.0...v10.1.1) (2022-09-30)


### Bug Fixes

* changed client guard to use the enableClientToken env var ([590fae6](https://github.com/US-EPA-CAMD/easey-common/commit/590fae608203022998fc53f4e4eb1c6865846299))

# [10.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v10.0.0...v10.1.0) (2022-09-30)


### Features

* **client guard:** changed client guard to use enableAuthToken env var ([6049883](https://github.com/US-EPA-CAMD/easey-common/commit/6049883286ef167b15cb8af4c29aaa6048735cb8))

# [10.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v9.0.0...v10.0.0) (2022-09-30)


### Features

* added functions for getting config values ([cdaef74](https://github.com/US-EPA-CAMD/easey-common/commit/cdaef7432ce9cfa0e72172040bfdfc560979ec27))


### BREAKING CHANGES

* added functions for getting config values

# [9.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v8.2.0...v9.0.0) (2022-09-28)


### Features

* changed CurrentUser decorator to User ([fde831c](https://github.com/US-EPA-CAMD/easey-common/commit/fde831c8803cb22d5e8318a38da86cfb9860057a))


### BREAKING CHANGES

* changed CurrentUser decorator to User to prevent conflict with CurrentUser
interface

# [8.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v8.1.0...v8.2.0) (2022-09-28)


### Features

* added UserRole and CurrentUser interfaces ([18c72b7](https://github.com/US-EPA-CAMD/easey-common/commit/18c72b7d79f357491f4ec959f7f5298f5deea700))

# [8.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v8.0.0...v8.1.0) (2022-09-28)


### Features

* removed authtoken decorator as it is not a common function ([e63646c](https://github.com/US-EPA-CAMD/easey-common/commit/e63646c36fc54f47819d3ba6e223456ed2e867b4))

# [8.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v7.0.1...v8.0.0) (2022-09-28)


### Bug Fixes

* fixed LoggingException super call & added auth-token decorator to index file ([c3d8e70](https://github.com/US-EPA-CAMD/easey-common/commit/c3d8e7050427f1f35e4357c87f259fd0830950ea))


### Features

* added error classification ([31c2852](https://github.com/US-EPA-CAMD/easey-common/commit/31c2852981933da75e1d0160dd1e09d29a75908b))
* **auth & token guards:** changes to auth & token guard to fix auth issues ([9be4987](https://github.com/US-EPA-CAMD/easey-common/commit/9be49874b8b87de62a4650f6af75bbcd3b8695d4))


### BREAKING CHANGES

* **auth & token guards:** changes to auth & token guard to fix passing of tokens in authorization header
properly

## [7.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v7.0.0...v7.0.1) (2022-09-14)


### Bug Fixes

* locally scoped gateway guard ([a32004b](https://github.com/US-EPA-CAMD/easey-common/commit/a32004ba2af168642d4a5a4800094aee958c266f))

# [7.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v6.4.4...v7.0.0) (2022-09-14)


### Features

* removed nestjs bootstrap ([a8321e9](https://github.com/US-EPA-CAMD/easey-common/commit/a8321e9da24775ff343f98215246f9b753ff1c47))


### BREAKING CHANGES

* Removed bootstrap.js from nestjs directory

## [6.4.4](https://github.com/US-EPA-CAMD/easey-common/compare/v6.4.3...v6.4.4) (2022-09-14)


### Bug Fixes

* fix to parsing of gateway guard ([29f9f62](https://github.com/US-EPA-CAMD/easey-common/commit/29f9f625a578619e22401917d7383274fbe85ef2))

## [6.4.3](https://github.com/US-EPA-CAMD/easey-common/compare/v6.4.2...v6.4.3) (2022-09-13)


### Bug Fixes

* additional logging ([836b8b1](https://github.com/US-EPA-CAMD/easey-common/commit/836b8b10f50ba5a6acfc0f6075c66134313dc267))

## [6.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v6.4.1...v6.4.2) (2022-09-13)


### Bug Fixes

* change to gateway guard naming convention ([218251f](https://github.com/US-EPA-CAMD/easey-common/commit/218251f675219ad49a8fbed4d90a9db7e9c37b5a))

## [6.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v6.4.0...v6.4.1) (2022-09-13)


### Bug Fixes

* additional logging ([5d09d99](https://github.com/US-EPA-CAMD/easey-common/commit/5d09d9941c750b525b2d6fa693b78ddb46e3ad99))

# [6.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v6.3.0...v6.4.0) (2022-09-12)


### Features

* added global gateway guard ([73b73d9](https://github.com/US-EPA-CAMD/easey-common/commit/73b73d9df11e0c3f3e20e5dcc2a3deb52424dbe6))

# [6.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v6.2.0...v6.3.0) (2022-08-29)


### Bug Fixes

* fixing missing comma in function def ([eb050c7](https://github.com/US-EPA-CAMD/easey-common/commit/eb050c78388bad9ab1c417886e85703fc03faff9))


### Features

* **added check catalog service:** added check catalog service to manage result messages ([36c434e](https://github.com/US-EPA-CAMD/easey-common/commit/36c434e09e4b26b1a0cfb9dfd561db95680002b1))

# [6.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.5...v6.2.0) (2022-08-28)


### Features

* **added new nestjs functions:** split nestjs bootstrap function into 2 new common functions ([1e105f1](https://github.com/US-EPA-CAMD/easey-common/commit/1e105f1fa06220a2423215d8484bf07b01a11702))

## [6.1.5](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.4...v6.1.5) (2022-08-08)


### Bug Fixes

* added environment check to cors service ([a85d5d7](https://github.com/US-EPA-CAMD/easey-common/commit/a85d5d7b97c1bcff13a932da1cee072f5991562b))

## [6.1.4](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.3...v6.1.4) (2022-08-05)


### Bug Fixes

* update logging exceptions ([6ad40e6](https://github.com/US-EPA-CAMD/easey-common/commit/6ad40e681cf6f0e133944a5f97ba97e5a2f93420))

## [6.1.3](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.2...v6.1.3) (2022-08-05)


### Bug Fixes

* fixed the logging exception to accept object as well as string ([e2b766b](https://github.com/US-EPA-CAMD/easey-common/commit/e2b766b9493bd60d9cb52114a828e35eba510d05))

## [6.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.1...v6.1.2) (2022-07-28)


### Bug Fixes

* changed production text color ([f8b6b41](https://github.com/US-EPA-CAMD/easey-common/commit/f8b6b41d0739e1c54b034f781a87eeb55056c64f))

## [6.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v6.1.0...v6.1.1) (2022-07-28)


### Bug Fixes

* added line breaks to swagger description ([a19e9a7](https://github.com/US-EPA-CAMD/easey-common/commit/a19e9a73c2eab772b75e31646ddb125db3425818))

# [6.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v6.0.0...v6.1.0) (2022-07-28)


### Bug Fixes

* merged current code base ([9750d9e](https://github.com/US-EPA-CAMD/easey-common/commit/9750d9e9cdbfecea437e4ac70cdd30bfd7cc6170))


### Features

* added description to bootstrap swagger ([6b0e64d](https://github.com/US-EPA-CAMD/easey-common/commit/6b0e64dc50e74de1ba2b7203dca8faf175818398))

# [6.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v5.4.2...v6.0.0) (2022-07-22)


### Features

* added support for new logging framework ([c9c03e9](https://github.com/US-EPA-CAMD/easey-common/commit/c9c03e975e61bf443df88be885cdf18829677035))


### BREAKING CHANGES

* The new logger.error() method now only takes the actually error, and should not be
called directly. Only LoggingError() exception should be thrown when errors need to be logged.

## [5.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v5.4.1...v5.4.2) (2022-07-22)


### Bug Fixes

* update property metadata for reporting period ([81d80d3](https://github.com/US-EPA-CAMD/easey-common/commit/81d80d3b122b28e5c961f357ce7e85a5bc4b36f9))

## [5.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v5.4.0...v5.4.1) (2022-07-15)


### Bug Fixes

* **cors-options.service.ts:** removed uneeded logs ([58515cb](https://github.com/US-EPA-CAMD/easey-common/commit/58515cb7fb19d9ce60c81c51830d6ef6b1fb0e80))

# [5.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.7...v5.4.0) (2022-07-15)


### Features

* **property-metadata.constants.ts:** added qa certification parameters to metadata ([82225e1](https://github.com/US-EPA-CAMD/easey-common/commit/82225e16688cb184d3a0b60712eb70caddda9a3a))

## [5.3.7](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.6...v5.3.7) (2022-07-14)


### Bug Fixes

* defaulted to number ms value ([894b325](https://github.com/US-EPA-CAMD/easey-common/commit/894b3259def1a0ceaacc43f156f6367bc7cf7e7a))

## [5.3.6](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.5...v5.3.6) (2022-07-14)


### Bug Fixes

* added app timeout config ([915daa2](https://github.com/US-EPA-CAMD/easey-common/commit/915daa223857ea713d7d861361f0190f837b7497))

## [5.3.5](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.4...v5.3.5) (2022-07-11)


### Bug Fixes

* added a cache control header ([1310c08](https://github.com/US-EPA-CAMD/easey-common/commit/1310c08a0f72f9d30ccd39fa3db7ff3a2616a778))

## [5.3.4](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.3...v5.3.4) (2022-07-11)


### Bug Fixes

* added additional cors logging ([4341343](https://github.com/US-EPA-CAMD/easey-common/commit/4341343aa42cd64af2533e34d47d7ba294f4ff8d))

## [5.3.3](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.2...v5.3.3) (2022-07-06)


### Bug Fixes

* added origin: true response ([df00859](https://github.com/US-EPA-CAMD/easey-common/commit/df00859d3f8de01043f6b075e0826dd4a7bfcf57))

## [5.3.2](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.1...v5.3.2) (2022-07-06)


### Bug Fixes

* added a vary * header to all cors preflight responses ([12c1f91](https://github.com/US-EPA-CAMD/easey-common/commit/12c1f914aa3ee5ebdd4fbb0bb1a1b89d3ba89c92))

## [5.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v5.3.0...v5.3.1) (2022-07-06)


### Bug Fixes

* logging for CORs ([0b6132d](https://github.com/US-EPA-CAMD/easey-common/commit/0b6132d9231ae58233eddfbea6daaf808bf0d502))

# [5.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v5.2.0...v5.3.0) (2022-06-20)


### Features

* switched to new cors_config table ([e7d89c8](https://github.com/US-EPA-CAMD/easey-common/commit/e7d89c8572ae1202631bbe0b20a52336fff314df))

# [5.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v5.1.2...v5.2.0) (2022-06-09)


### Features

* added ClientToken guard ([b92290d](https://github.com/US-EPA-CAMD/easey-common/commit/b92290d4c9df5c7a661b42d0ddbf0bbea42cd964))

## [5.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v5.1.1...v5.1.2) (2022-05-17)


### Bug Fixes

* refactored package transforms ([68466e5](https://github.com/US-EPA-CAMD/easey-common/commit/68466e5f57f89ed654878d2bd3c75fb994cf9699))

## [5.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v5.1.0...v5.1.1) (2022-05-17)


### Bug Fixes

* modified transforms to download faster ([5a7a9a0](https://github.com/US-EPA-CAMD/easey-common/commit/5a7a9a0f04e4fb0037a85c1f813bb44d00ddcf1c))

# [5.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v5.0.1...v5.1.0) (2022-05-16)


### Features

* **error-messages.constants.ts:** added error message for date range limit ([224d205](https://github.com/US-EPA-CAMD/easey-common/commit/224d205b678bf87565c0143959d96604ada76353))
* **is-date-in-range-limit.pipe.ts:** added date range validation pipe ([fb1fdce](https://github.com/US-EPA-CAMD/easey-common/commit/fb1fdceefade4e914a1026e4cbd7e6206ec7529b))

## [5.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v5.0.0...v5.0.1) (2022-05-07)


### Bug Fixes

* configuring body-parser to allow configurable request payload size ([2f9c750](https://github.com/US-EPA-CAMD/easey-common/commit/2f9c750b4e19f2f8f2d3d2ab101227c5568a1b09))
* using body-parser to configure request payload size ([2a5eae8](https://github.com/US-EPA-CAMD/easey-common/commit/2a5eae8a77956a8de6b9c5157c56688469c96ee8))

# [5.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.8.2...v5.0.0) (2022-05-07)


### Features

* added request size limit configuration ([a016d7a](https://github.com/US-EPA-CAMD/easey-common/commit/a016d7a129b43fc6528c2110fcf2bb17fd36c45a))


### BREAKING CHANGES

* added request size limit configuration to provide ability to increase payload size
to prevent payload too large error

## [4.8.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.8.1...v4.8.2) (2022-04-08)


### Bug Fixes

* added client release to streaming on end ([b731fb1](https://github.com/US-EPA-CAMD/easey-common/commit/b731fb10225c0ad2ad48c673259d31c5d3e0672f))

## [4.8.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.8.0...v4.8.1) (2022-04-07)


### Bug Fixes

* added index.ts ([d6bb2aa](https://github.com/US-EPA-CAMD/easey-common/commit/d6bb2aa4d88ffc4ae557c20a738085dfe4083351))

# [4.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.7.0...v4.8.0) (2022-04-07)


### Features

* added streaming service and module ([8b28581](https://github.com/US-EPA-CAMD/easey-common/commit/8b28581c9289889a180c820336710cf5ac0d21e6))

# [4.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.6.2...v4.7.0) (2022-03-23)


### Bug Fixes

* **index.ts:** add IsNotEmptyString validaiton pipe to index.ts file ([742e215](https://github.com/US-EPA-CAMD/easey-common/commit/742e2155e94fc981b13e0e09f0a2e53f5d1b54c1))
* **is-not-empty-string.pipe.ts:** modify validation to use isNotEmpty ([4175f62](https://github.com/US-EPA-CAMD/easey-common/commit/4175f62915e8a1f492698bbd67ab2861c72cff9a))


### Features

* **is-not-empty-string.pipe.ts:** add validation to check if value is empty ([64e1578](https://github.com/US-EPA-CAMD/easey-common/commit/64e1578e6bd43445a0afd5b1a2be4b7c0c08ecde))

## [4.6.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.6.1...v4.6.2) (2022-03-16)


### Bug Fixes

* **error-messages.constants.ts:** modify required parameter error message ([f2d2e9f](https://github.com/US-EPA-CAMD/easey-common/commit/f2d2e9f6e1b7ed329aaece3ccb6ce33814d8197c))

## [4.6.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.6.0...v4.6.1) (2022-03-15)


### Bug Fixes

* fix to transformers ([28441ee](https://github.com/US-EPA-CAMD/easey-common/commit/28441ee008c5b07091c9c47c1e2e1b3c324194dd))

# [4.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.5.3...v4.6.0) (2022-03-15)


### Features

* improved transformer efficiency ([d157f10](https://github.com/US-EPA-CAMD/easey-common/commit/d157f101fdbcefd944e7afd66bd76affddce6b55))
* reconfigured the transformers to be more efficient ([9a88345](https://github.com/US-EPA-CAMD/easey-common/commit/9a8834524bbb888ccc721a271dcde45c479649c2))

## [4.5.3](https://github.com/US-EPA-CAMD/easey-common/compare/v4.5.2...v4.5.3) (2022-03-15)


### Bug Fixes

* **exclude-allowance-compliance.enum.ts:** added additional excludable values ([f2e51f4](https://github.com/US-EPA-CAMD/easey-common/commit/f2e51f49cd79d4e60d4b8678ca78fd6cbd248f7e))

## [4.5.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.5.1...v4.5.2) (2022-03-14)


### Bug Fixes

* **exclude-allowance-transactions.enum.ts:** modify ExcludeAllowanceTransactions ([16d5065](https://github.com/US-EPA-CAMD/easey-common/commit/16d50651b17c3af744792e24e74995a32422eb53))

## [4.5.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.5.0...v4.5.1) (2022-03-14)


### Bug Fixes

* **enum/index.ts:** add enums to index.ts file ([d77f547](https://github.com/US-EPA-CAMD/easey-common/commit/d77f547faf97d7a2a7e1edc816100feaae49232c))

# [4.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.4.3...v4.5.0) (2022-03-14)


### Features

* **enums:** adding exclude enums for account API ([a3b9725](https://github.com/US-EPA-CAMD/easey-common/commit/a3b9725c41696b98fdb65d6ee6ffa3aac409315b))
* **exclude-facility-attributes.enum.ts:** added exclude facility attributes enum ([e7ee7b9](https://github.com/US-EPA-CAMD/easey-common/commit/e7ee7b96c48de4d36d6b7274dfa094b4aaa2bc3c))

## [4.4.3](https://github.com/US-EPA-CAMD/easey-common/compare/v4.4.2...v4.4.3) (2022-03-09)


### Bug Fixes

* **exclude.helper.ts:** fix to check if exclude exists ([964dc0e](https://github.com/US-EPA-CAMD/easey-common/commit/964dc0e9e182fd1e45777f07216f49222eb7075b))

## [4.4.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.4.1...v4.4.2) (2022-03-09)


### Bug Fixes

* **excludehourlymatsapportionedemissions:** fix hfInputRate typo ([9057b5e](https://github.com/US-EPA-CAMD/easey-common/commit/9057b5ef73ca9809b855cf90ac35060220520f03))

## [4.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.4.0...v4.4.1) (2022-03-08)


### Bug Fixes

* **index.ts:** add exports to index.ts in enums, pipes, and utilities folders ([b093913](https://github.com/US-EPA-CAMD/easey-common/commit/b09391369ed2633bca9c2c6353ff51dfecc66841))

# [4.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.3.1...v4.4.0) (2022-03-08)


### Features

* add validation, helper function, and enum to support exclude parameter ([609a82c](https://github.com/US-EPA-CAMD/easey-common/commit/609a82c611aa6d467246b77ac5ff5c0abfc9ecef))

## [4.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.3.0...v4.3.1) (2022-02-25)


### Bug Fixes

* **property-metadata.constants.ts:** fix hgMass label ([c572a14](https://github.com/US-EPA-CAMD/easey-common/commit/c572a143b3d3f764dfdc929a5b096c5357821f61))

# [4.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.2.1...v4.3.0) (2022-02-24)


### Features

* added app container ([3200524](https://github.com/US-EPA-CAMD/easey-common/commit/3200524abf5a5fa16ea63fdc2e963e11ff867084))

## [4.2.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.2.0...v4.2.1) (2022-02-24)


### Bug Fixes

* fix IsInRange ([6023b3d](https://github.com/US-EPA-CAMD/easey-common/commit/6023b3dc584e43c9b58f5ed15593ef783858c176))

# [4.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.1.2...v4.2.0) (2022-02-22)


### Features

* **property-metadata.constants.ts:** adding MATS properties ([ed06ee5](https://github.com/US-EPA-CAMD/easey-common/commit/ed06ee580d8b32f0f6f618155e11a5e6c66460dc))

## [4.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.1.1...v4.1.2) (2022-02-17)


### Bug Fixes

* **api-config.service.ts:** env variable checks ([e4b3a29](https://github.com/US-EPA-CAMD/easey-common/commit/e4b3a29b5154a5f30f55883772498bdfb3ab6619)), closes [#2651](https://github.com/US-EPA-CAMD/easey-common/issues/2651)

## [4.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.1.0...v4.1.1) (2022-02-17)


### Bug Fixes

* **error message constants:** updated the program error message to link out to the MDM ([82e55b4](https://github.com/US-EPA-CAMD/easey-common/commit/82e55b4b700d33012158fd66a3434d77a358cc74)), closes [#2651](https://github.com/US-EPA-CAMD/easey-common/issues/2651)

# [4.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v4.0.4...v4.1.0) (2022-02-15)


### Features

* **error messages:** update state code error message ([7350a67](https://github.com/US-EPA-CAMD/easey-common/commit/7350a677e8e8aa964242427a5f7af4e74597c0ec)), closes [#2447](https://github.com/US-EPA-CAMD/easey-common/issues/2447)

## [4.0.4](https://github.com/US-EPA-CAMD/easey-common/compare/v4.0.3...v4.0.4) (2022-02-15)


### Bug Fixes

* fixing api config to use http for localhost ([a36dd63](https://github.com/US-EPA-CAMD/easey-common/commit/a36dd6307fe2fd271c95dd7e113f1f0922612706))

## [4.0.3](https://github.com/US-EPA-CAMD/easey-common/compare/v4.0.2...v4.0.3) (2022-02-15)


### Bug Fixes

* fixing pagination headers and cors caching ([adcff89](https://github.com/US-EPA-CAMD/easey-common/commit/adcff893286664be753c5acb2f6d9731fb476e94))

## [4.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v4.0.1...v4.0.2) (2022-02-15)


### Bug Fixes

* fixing pagination response headers ([fe87ca2](https://github.com/US-EPA-CAMD/easey-common/commit/fe87ca2525ff988f80b470786192b623b13a42ea))

## [4.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v4.0.0...v4.0.1) (2022-02-15)


### Bug Fixes

* fixing pagination response headers ([3011a85](https://github.com/US-EPA-CAMD/easey-common/commit/3011a8511d792aa1b1e55dc994ce00e78bb42504))

# [4.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v3.0.0...v4.0.0) (2022-02-15)


### Code Refactoring

* refactor ResponseHeaders and ApiConfigService ([f2799f1](https://github.com/US-EPA-CAMD/easey-common/commit/f2799f1f4edf40f6dba4b9c77c871e767cf9d630))


### BREAKING CHANGES

* function names & parameter changes

# [3.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.13.0...v3.0.0) (2022-02-14)


### Code Refactoring

* refactoring response headers to be consistent across all api's ([87efd81](https://github.com/US-EPA-CAMD/easey-common/commit/87efd81e1178aab4fff920f38c1e0a2128f2549c))


### BREAKING CHANGES

* function paramters changed

# [2.13.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.12.0...v2.13.0) (2022-02-14)


### Features

* **error messages update:** update error messages ([1a7adcb](https://github.com/US-EPA-CAMD/easey-common/commit/1a7adcb9401f54920671b3b0db0da0a175fdda0b)), closes [#2447](https://github.com/US-EPA-CAMD/easey-common/issues/2447)

# [2.12.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.11.0...v2.12.0) (2022-02-12)


### Features

* added common dbConfig function ([d856747](https://github.com/US-EPA-CAMD/easey-common/commit/d85674702d1966ebac0238da9c7a2f29baaf489c))

# [2.11.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.10.0...v2.11.0) (2022-02-12)


### Features

* added common dbConfig for api's ([3bdc65c](https://github.com/US-EPA-CAMD/easey-common/commit/3bdc65c88797b75769a8c44b3f9065017aca3c41))

# [2.10.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.9.0...v2.10.0) (2022-02-12)


### Features

* added parseBool function & cors cache control headers ([051f4a6](https://github.com/US-EPA-CAMD/easey-common/commit/051f4a681f83537e99ad492af2fefedb061c58f7))

# [2.9.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.8.0...v2.9.0) (2022-02-11)


### Features

* **error messages update:** update error messages to reflect changes to APIs ([eec22f6](https://github.com/US-EPA-CAMD/easey-common/commit/eec22f6fcb56d770f2d41db518cfaf4d2280d904)), closes [#2447](https://github.com/US-EPA-CAMD/easey-common/issues/2447)
* **error messages:** update error messages ([fec904f](https://github.com/US-EPA-CAMD/easey-common/commit/fec904fd7e201683c56d5f6e5863e7a76096b27f)), closes [#2447](https://github.com/US-EPA-CAMD/easey-common/issues/2447)
* **error messages:** update the error messages to reflect changes to APIs ([011fe52](https://github.com/US-EPA-CAMD/easey-common/commit/011fe52b9c013613af00e8d5e43c2c39cce61e9b)), closes [#2447](https://github.com/US-EPA-CAMD/easey-common/issues/2447)

# [2.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.7.0...v2.8.0) (2022-02-04)


### Features

* added additional number validation pipes for pagination ([0474f98](https://github.com/US-EPA-CAMD/easey-common/commit/0474f9846563e8f8de951808908fa0527233f8cd))

# [2.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.6.2...v2.7.0) (2022-01-31)


### Features

* **transaction type enum:** update the transaction-type enum ([6548df7](https://github.com/US-EPA-CAMD/easey-common/commit/6548df7ff25e270f84d6a022e60dbaf578fb183c))

## [2.6.2](https://github.com/US-EPA-CAMD/easey-common/compare/v2.6.1...v2.6.2) (2022-01-31)


### Bug Fixes

* fixing bug regarding field mapping for csv conversion ([f662e0d](https://github.com/US-EPA-CAMD/easey-common/commit/f662e0d3ba63a68a03e9a8c6440d102a2c747c28))

## [2.6.1](https://github.com/US-EPA-CAMD/easey-common/compare/v2.6.0...v2.6.1) (2022-01-31)


### Bug Fixes

* changed default buffer size in transforms to 1MB & fixed a bug with streaming small payloads ([3a7fba7](https://github.com/US-EPA-CAMD/easey-common/commit/3a7fba77ae0d8f8c1a8f5d34d52518657935bc13))

# [2.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.5.0...v2.6.0) (2022-01-30)


### Features

* added NumericColumnTransformer & default value to bootstrao allowCredentials param ([d96e791](https://github.com/US-EPA-CAMD/easey-common/commit/d96e791a6614833cda0c6ccdf8bd449f863eb4a3))

# [2.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.4.1...v2.5.0) (2022-01-29)


### Features

* added PlainToCSV and PlainToJSON transforms to suport streaming ([d7dfa79](https://github.com/US-EPA-CAMD/easey-common/commit/d7dfa793962f07faddcf088dc82e1bc9ed98b680))

## [2.4.1](https://github.com/US-EPA-CAMD/easey-common/compare/v2.4.0...v2.4.1) (2022-01-24)


### Bug Fixes

* added config boolean ([548eaa8](https://github.com/US-EPA-CAMD/easey-common/commit/548eaa88e4f0aa61658dbac6a11054310b19184b))

# [2.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.3.2...v2.4.0) (2022-01-24)


### Features

* included access-allow-credential to preflight requests ([cff7952](https://github.com/US-EPA-CAMD/easey-common/commit/cff7952892b51e198988a1dc4c732185076be8d8))

## [2.3.2](https://github.com/US-EPA-CAMD/easey-common/compare/v2.3.1...v2.3.2) (2022-01-21)


### Bug Fixes

* **error messages:** fixed typo in reporting quarter error message ([2e476df](https://github.com/US-EPA-CAMD/easey-common/commit/2e476dfba9874ca438500eefc96d0d5f59e9b502))

## [2.3.1](https://github.com/US-EPA-CAMD/easey-common/compare/v2.3.0...v2.3.1) (2022-01-03)


### Bug Fixes

* **account-type-code.enum.ts:** add AccountTypeCode to index.ts ([2e5974d](https://github.com/US-EPA-CAMD/easey-common/commit/2e5974d48e6aa6e692436705633f4bcdaf7c701f))
* **enums/index.ts:** fix formatting ([bb0c0ef](https://github.com/US-EPA-CAMD/easey-common/commit/bb0c0ef38ac656a79f6f73a778b58ee55761e932))

# [2.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.2.0...v2.3.0) (2022-01-03)


### Features

* **account-type-code.enum.ts:** added account type code enum for MDM endpoint ([9a7bb96](https://github.com/US-EPA-CAMD/easey-common/commit/9a7bb96906142b50846d9534cbbc26adca4831cb))

# [2.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.1.2...v2.2.0) (2021-12-30)


### Features

* **property-metadata.constants.ts:** added MDM parameter descriptions ([24e1fe4](https://github.com/US-EPA-CAMD/easey-common/commit/24e1fe48510fc41ab5a3672e4b684b703861d04d))
* **property-metadata.constants.ts:** fixed null example value ([255b330](https://github.com/US-EPA-CAMD/easey-common/commit/255b33038b4c166efdd5ad206508c85191ad746f))

## [2.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v2.1.1...v2.1.2) (2021-12-27)


### Bug Fixes

* **property-metadata.constants.ts:** updated fieldLabels ([bcfdb90](https://github.com/US-EPA-CAMD/easey-common/commit/bcfdb9015167cfba16760a636673c894992ce416)), closes [#2409](https://github.com/US-EPA-CAMD/easey-common/issues/2409)

## [2.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v2.1.0...v2.1.1) (2021-12-15)


### Bug Fixes

* helmet Content Security Policy support for Swagger UI ([3118a35](https://github.com/US-EPA-CAMD/easey-common/commit/3118a3541161c3a72f9d51740bc5adc9242d1192))

# [2.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.5...v2.1.0) (2021-12-14)


### Features

* added more metadata properties ([bdb0c60](https://github.com/US-EPA-CAMD/easey-common/commit/bdb0c6042d37a81d24f4c1e3b80f3102c31c2310))

## [2.0.5](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.4...v2.0.5) (2021-12-12)


### Bug Fixes

* switched AuthGuard to get api key from app config ([60eef5d](https://github.com/US-EPA-CAMD/easey-common/commit/60eef5d39221ed4047286d7ad6be024ad445464f))

## [2.0.4](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.3...v2.0.4) (2021-12-12)


### Bug Fixes

* fixing exception thrown in auth guard when checking out monitor plan ([21449fb](https://github.com/US-EPA-CAMD/easey-common/commit/21449fbeb526669b0402ce6bf9d91700a6fd2b8b))

## [2.0.3](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.2...v2.0.3) (2021-12-12)


### Bug Fixes

* removing a console.log ([eef5d33](https://github.com/US-EPA-CAMD/easey-common/commit/eef5d33523048dd245ff6c00949588bf1ed2605a))

## [2.0.2](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.1...v2.0.2) (2021-12-12)


### Bug Fixes

* looking for api key in either the x-api-key or x-api-user-id request headers ([7346dcd](https://github.com/US-EPA-CAMD/easey-common/commit/7346dcd50bd1fd65d5d06173f9c5d168bc6c5750))

## [2.0.1](https://github.com/US-EPA-CAMD/easey-common/compare/v2.0.0...v2.0.1) (2021-12-11)


### Bug Fixes

* fixing auth guard to use X-Api-User-Id vs x-api-key header ([94708ca](https://github.com/US-EPA-CAMD/easey-common/commit/94708ca94a8cca8b94ef92090046b9653a547bc4))

# [2.0.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.16.0...v2.0.0) (2021-12-11)


### Code Refactoring

* removed nestjs bootstrap boolean params in favor of env vars ([89372c4](https://github.com/US-EPA-CAMD/easey-common/commit/89372c49d931b5314ef1f4424510c2bc87a5ce77))


### BREAKING CHANGES

* removed enableCors, enableApiKey, enableAuthToken, & enableGlobalValidationPipes
params and switched them to env vars

# [1.16.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.15.0...v1.16.0) (2021-12-11)


### Features

* changed nestjs bootstrap function param useGlobalPipes to enableGlobalValidationPipe ([5ba03aa](https://github.com/US-EPA-CAMD/easey-common/commit/5ba03aaf90ba082bfa2d3fa7001a97d940d5eb8e))

# [1.15.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.14.1...v1.15.0) (2021-12-11)


### Features

* added params to nestjs bootstrap function for cors, auth, & validation ([0ad92a0](https://github.com/US-EPA-CAMD/easey-common/commit/0ad92a05cc5aea5e40c996a73899894c53fdbeab))

## [1.14.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.14.0...v1.14.1) (2021-12-11)


### Bug Fixes

* added class transform due to global validation pipe ([1dd65e0](https://github.com/US-EPA-CAMD/easey-common/commit/1dd65e05b261dcff7c0af580474218b43b246f39))
* fixing conflicts ([f0ebd1c](https://github.com/US-EPA-CAMD/easey-common/commit/f0ebd1c0b17ce6c7e34cfbf1757e0d73cafafb7a))

# [1.14.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.13.1...v1.14.0) (2021-12-11)


### Bug Fixes

* forgot dependencies ([0ec6ee4](https://github.com/US-EPA-CAMD/easey-common/commit/0ec6ee4eb2da6f2751030f261535c030fab164ee))


### Features

* added nestjs bootstrap function ([363ea06](https://github.com/US-EPA-CAMD/easey-common/commit/363ea06bbd3e4ed114faa65d9c887f3b1a3638ee))

## [1.13.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.13.0...v1.13.1) (2021-12-10)


### Bug Fixes

* fixed bug ([b10de5f](https://github.com/US-EPA-CAMD/easey-common/commit/b10de5fc2b37dc36d4e1f3bcc4b9121e2d92302c))
* pass API key to auth api ([0316287](https://github.com/US-EPA-CAMD/easey-common/commit/031628730b4249cbd05cf1683eeb4e86f51d7e82))

# [1.13.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.12.1...v1.13.0) (2021-12-09)


### Features

* current date query ([8b38718](https://github.com/US-EPA-CAMD/easey-common/commit/8b38718b350bba394f2cc47d1bd7edeb10da1800))

## [1.12.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.12.0...v1.12.1) (2021-12-02)


### Bug Fixes

* **property-metadata.constants.ts:** modify typo in buyAccountTypeCode ([5eb92fb](https://github.com/US-EPA-CAMD/easey-common/commit/5eb92fb3d148e6d419eb0ba01320b7dedbef43de))

# [1.12.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.9...v1.12.0) (2021-12-02)


### Features

* **property-metadata.constants.ts:** add buy and sell account type code labels ([2488d55](https://github.com/US-EPA-CAMD/easey-common/commit/2488d556e6bc16dbb2d204c3b28e1073c69579f4))

## [1.11.9](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.8...v1.11.9) (2021-12-01)


### Bug Fixes

* pulled master ([c1f9602](https://github.com/US-EPA-CAMD/easey-common/commit/c1f9602ad2cffd7948d8cb09a8e03cd874884fe9))
* removed uuidv4 ([31d8e8a](https://github.com/US-EPA-CAMD/easey-common/commit/31d8e8a74ac5f470379e109f3f83704faa5e7b68))

## [1.11.8](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.7...v1.11.8) (2021-12-01)


### Bug Fixes

* removed uuid ([4b4ce6f](https://github.com/US-EPA-CAMD/easey-common/commit/4b4ce6f63fc43772fbca894761952aff76b1e301))

## [1.11.7](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.6...v1.11.7) (2021-11-30)


### Bug Fixes

* still working on resolutions and dependencies ([7dee61e](https://github.com/US-EPA-CAMD/easey-common/commit/7dee61e3e2fb94cf5719423f32b95386e4bf0158))

## [1.11.6](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.5...v1.11.6) (2021-11-30)


### Bug Fixes

* changing uuid to uuidv4 ([5023130](https://github.com/US-EPA-CAMD/easey-common/commit/502313070ce6b27c4fc1421f3dbc648b5209dfa9))

## [1.11.5](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.4...v1.11.5) (2021-11-30)


### Bug Fixes

* adding back resolutions but without nestjs dependencies that conflict ([595a44e](https://github.com/US-EPA-CAMD/easey-common/commit/595a44ee17fc79b168fca2423610b012320c28ff))

## [1.11.4](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.3...v1.11.4) (2021-11-30)


### Bug Fixes

* removing resolutions and down grading uuid and others that conflict with nestjs ([44046d9](https://github.com/US-EPA-CAMD/easey-common/commit/44046d9569d54a66b76c4d13ec2cea9a8b46f9b2))

## [1.11.3](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.2...v1.11.3) (2021-11-30)


### Bug Fixes

* adding resolutions to resolve vulnerabilities ([cca6972](https://github.com/US-EPA-CAMD/easey-common/commit/cca697283dcbfdd8769bfcf8645415e2cf83ed20))

## [1.11.2](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.1...v1.11.2) (2021-11-30)


### Bug Fixes

* fixing dependency issues causing build breaks ([cada167](https://github.com/US-EPA-CAMD/easey-common/commit/cada167c0c8b256fe0e148b15c1cd028d2605fa4))

## [1.11.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.11.0...v1.11.1) (2021-11-30)


### Bug Fixes

* edit to logger error handler ([e19331b](https://github.com/US-EPA-CAMD/easey-common/commit/e19331bcbef8d4785c2e845d8f44743f1184ef1b))

# [1.11.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.10.1...v1.11.0) (2021-11-30)


### Features

* changed logger to no longer throw ([736997f](https://github.com/US-EPA-CAMD/easey-common/commit/736997f21890f7f726506c697281b738fcf55fd6))

## [1.10.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.10.0...v1.10.1) (2021-11-23)


### Bug Fixes

* added README.md disclaimer, license & contribution ([7ae379e](https://github.com/US-EPA-CAMD/easey-common/commit/7ae379e23cc61a6e5fa1b82e73a9925354af0ebf))
* reordered license, contributing, and disclaimer text ([22aac4b](https://github.com/US-EPA-CAMD/easey-common/commit/22aac4baa130aee48c1037e0a7cba8d31985a065))

# [1.10.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.9.0...v1.10.0) (2021-11-19)


### Features

* **property-metadata.constants.ts:** modify propertyMetadata labels ([bdcd26c](https://github.com/US-EPA-CAMD/easey-common/commit/bdcd26c65a2ba6da47fb3398f8e035c4812cc5b0))

# [1.9.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.5...v1.9.0) (2021-11-05)


### Features

* **program enums:** modify the program enums to include caspar ozone group 3 program (CSOSG3) ([d233e15](https://github.com/US-EPA-CAMD/easey-common/commit/d233e15d120ab53bfb57020352e811428e6bbe06))

## [1.8.5](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.4...v1.8.5) (2021-11-03)


### Bug Fixes

* added license, readme, & other files to package ([1dd9d85](https://github.com/US-EPA-CAMD/easey-common/commit/1dd9d85e6382ef9fc78f9afc979f45ca433f59d3))

## [1.8.4](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.3...v1.8.4) (2021-11-03)


### Bug Fixes

* added test2 constant ([c82e525](https://github.com/US-EPA-CAMD/easey-common/commit/c82e5252be48cb6e0089fcc7c86777970950a601))

## [1.8.3](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.2...v1.8.3) (2021-11-03)


### Bug Fixes

* added a test constant ([7dd3c4c](https://github.com/US-EPA-CAMD/easey-common/commit/7dd3c4cb5d7dd4ed3392d320de4239185c204a4c))

## [1.8.2](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.1...v1.8.2) (2021-10-28)


### Bug Fixes

* added missing content ([deaf981](https://github.com/US-EPA-CAMD/easey-common/commit/deaf981fd828b2b04f819328b049f2c7d712f2f5))

## [1.8.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.8.0...v1.8.1) (2021-10-27)


### Bug Fixes

* removed entities ([8290ce8](https://github.com/US-EPA-CAMD/easey-common/commit/8290ce80962760ab3c03308d3376cb8487f5035e))

# [1.8.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.7.0...v1.8.0) (2021-10-27)


### Features

* updated package to include more shared code ([85cbbd7](https://github.com/US-EPA-CAMD/easey-common/commit/85cbbd7a2b2138f3d6ad3f628c49a699b8c14c51))

# [1.7.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.6.1...v1.7.0) (2021-10-27)


### Features

* updated Is-In-Date-Range ([4ab2fd0](https://github.com/US-EPA-CAMD/easey-common/commit/4ab2fd00d919507a52ac113722f440276f476ef8))

## [1.6.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.6.0...v1.6.1) (2021-10-26)


### Bug Fixes

* added comment ([93e118d](https://github.com/US-EPA-CAMD/easey-common/commit/93e118de44a621b0ebee8fa652766996c630250b))

# [1.6.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.5.1...v1.6.0) (2021-10-25)


### Features

* added Cors options and new pipe ([e8a52f0](https://github.com/US-EPA-CAMD/easey-common/commit/e8a52f06e2acc6685f8692727cdf4be230a0c250))

## [1.5.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.5.0...v1.5.1) (2021-10-21)


### Bug Fixes

* upgrading packages ([76b78c9](https://github.com/US-EPA-CAMD/easey-common/commit/76b78c90af7df67bc80a7837d4f216364c370ccb))

# [1.5.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.4.0...v1.5.0) (2021-10-20)


### Bug Fixes

* added index file for cors ([b32aafc](https://github.com/US-EPA-CAMD/easey-common/commit/b32aafcf6f4bec5434e2f21de764e977decaff4e))
* debuggin configureCorsOptions ([288160a](https://github.com/US-EPA-CAMD/easey-common/commit/288160ab8df16292655493882529b8806518d687))
* fixed imports ([56e2f4c](https://github.com/US-EPA-CAMD/easey-common/commit/56e2f4c84aef6ab32c22e6eaa39de3927f95f3a2))
* merge conflicts ([126eeee](https://github.com/US-EPA-CAMD/easey-common/commit/126eeee6d57d2e82d1edad9f55f5ff4cc408dc69))
* pulled from beta ([497bf23](https://github.com/US-EPA-CAMD/easey-common/commit/497bf23be4ee49e7a829315a0618fb6309af93c7))


### Features

* added corsConfigModule ([7915ebb](https://github.com/US-EPA-CAMD/easey-common/commit/7915ebbe654c3682582d712db324a08f8029c517))
* fixed peer dependencies ([6adcca3](https://github.com/US-EPA-CAMD/easey-common/commit/6adcca3c9821f1196036f07119ca5230c01b4c2c))
* removed old cors ([4c77b8f](https://github.com/US-EPA-CAMD/easey-common/commit/4c77b8f2bafe9331ec41efacc072ebb6a0bfdebd))

# [1.5.0-beta.3](https://github.com/US-EPA-CAMD/easey-common/compare/v1.5.0-beta.2...v1.5.0-beta.3) (2021-10-20)


### Bug Fixes

* fixed imports ([56e2f4c](https://github.com/US-EPA-CAMD/easey-common/commit/56e2f4c84aef6ab32c22e6eaa39de3927f95f3a2))


### Features

* removed old cors ([4c77b8f](https://github.com/US-EPA-CAMD/easey-common/commit/4c77b8f2bafe9331ec41efacc072ebb6a0bfdebd))

# [1.5.0-beta.2](https://github.com/US-EPA-CAMD/easey-common/compare/v1.5.0-beta.1...v1.5.0-beta.2) (2021-10-20)


### Bug Fixes

* added index file for cors ([b32aafc](https://github.com/US-EPA-CAMD/easey-common/commit/b32aafcf6f4bec5434e2f21de764e977decaff4e))
* pulled from beta ([497bf23](https://github.com/US-EPA-CAMD/easey-common/commit/497bf23be4ee49e7a829315a0618fb6309af93c7))

# [1.5.0-beta.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.4.1-beta.1...v1.5.0-beta.1) (2021-10-20)


### Bug Fixes

* merge conflicts ([126eeee](https://github.com/US-EPA-CAMD/easey-common/commit/126eeee6d57d2e82d1edad9f55f5ff4cc408dc69))


### Features

* added corsConfigModule ([7915ebb](https://github.com/US-EPA-CAMD/easey-common/commit/7915ebbe654c3682582d712db324a08f8029c517))
* fixed peer dependencies ([6adcca3](https://github.com/US-EPA-CAMD/easey-common/commit/6adcca3c9821f1196036f07119ca5230c01b4c2c))

## [1.4.1-beta.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.4.0...v1.4.1-beta.1) (2021-10-19)


### Bug Fixes

* debuggin configureCorsOptions ([288160a](https://github.com/US-EPA-CAMD/easey-common/commit/288160ab8df16292655493882529b8806518d687))

# [1.4.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.3.0...v1.4.0) (2021-10-19)


### Bug Fixes

* fixed errors ([7166c4e](https://github.com/US-EPA-CAMD/easey-common/commit/7166c4eae376b54282fa7b9dd3bc5055d51bf0dd))


### Features

* added cors configuration method ([121c95b](https://github.com/US-EPA-CAMD/easey-common/commit/121c95b25fa8a777e152b6fc07647a68d1b2093a))

# [1.3.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.7...v1.3.0) (2021-10-18)


### Features

* build fix ([153d71d](https://github.com/US-EPA-CAMD/easey-common/commit/153d71d24245b85309da69aece7159b605ddd8da))
* pull master ([7bf8217](https://github.com/US-EPA-CAMD/easey-common/commit/7bf82172a42f62539968e3ef4feec31ffbbfbead))

## [1.2.7](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.6...v1.2.7) (2021-10-15)


### Bug Fixes

* fixes ([4fc23b9](https://github.com/US-EPA-CAMD/easey-common/commit/4fc23b9df3b079a2aa443388d108a0e4ccaa1ddc))

## [1.2.6](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.5...v1.2.6) (2021-10-15)


### Bug Fixes

* potential bug fixes ([f576b40](https://github.com/US-EPA-CAMD/easey-common/commit/f576b4079055f1879c31c9f2db06158c7d499c94))

## [1.2.5](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.4...v1.2.5) (2021-10-15)


### Bug Fixes

* investigating fix ([f1f3083](https://github.com/US-EPA-CAMD/easey-common/commit/f1f308376df0e0b4ef6010f13a2bb0df824c8ebe))

## [1.2.4](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.3...v1.2.4) (2021-10-15)


### Bug Fixes

* attempt bug fix ([53f91bd](https://github.com/US-EPA-CAMD/easey-common/commit/53f91bd22bb51d96c278c67a697fa7f06bd42729))

## [1.2.3](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.2...v1.2.3) (2021-10-15)


### Bug Fixes

* potential bug fix ([d8c2d7c](https://github.com/US-EPA-CAMD/easey-common/commit/d8c2d7cce1fd2ebb19664f73bef7e5d44b762a8f))

## [1.2.2](https://github.com/US-EPA-CAMD/easey-common/compare/v1.2.1...v1.2.2) (2021-10-15)


### Bug Fixes

* potential bug fix ([e5d22d3](https://github.com/US-EPA-CAMD/easey-common/commit/e5d22d39a553f5152917dffcf9a02d18f07f0175))

# [1.2.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.6...v1.2.0) (2021-10-15)


### Features

* changed build order ([0584c38](https://github.com/US-EPA-CAMD/easey-common/commit/0584c38e2d407ed53315ba47eb7050a198f8d4d0))

## [1.1.6](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.5...v1.1.6) (2021-10-15)


### Bug Fixes

* bug fix to rerelease ([d27c0cd](https://github.com/US-EPA-CAMD/easey-common/commit/d27c0cd8fc98a17b0a3c8ab95617ceb950ab679b))
* changed build again ([18b0bc4](https://github.com/US-EPA-CAMD/easey-common/commit/18b0bc4a4f19d45bfd2e981a90d40383343690d5))

## [1.1.5](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.4...v1.1.5) (2021-10-15)


### Bug Fixes

* bug fix to rebuild ([caf0703](https://github.com/US-EPA-CAMD/easey-common/commit/caf070356ddb18cc31872c8917f90fc47635f8fb))

## [1.1.4](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.3...v1.1.4) (2021-10-15)


### Bug Fixes

* pulled in origin ([6c4defc](https://github.com/US-EPA-CAMD/easey-common/commit/6c4defc1d8e5ce656cfaa216c5396164b87b83a1))

## [1.1.3](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.2...v1.1.3) (2021-10-13)


### Bug Fixes

* included new library folder ([0f5f765](https://github.com/US-EPA-CAMD/easey-common/commit/0f5f765b7d27bf619dab9de533936623088cabc3))

## [1.1.2](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.1...v1.1.2) (2021-10-13)


### Bug Fixes

* installed dependencies and built ([004a90e](https://github.com/US-EPA-CAMD/easey-common/commit/004a90ea29f5ae73eb593593cec1992f54031768))
* pulled in previous changes ([ba80010](https://github.com/US-EPA-CAMD/easey-common/commit/ba800108384374ff75c8cf6bd25e8838fab0cb09))

## [1.1.1](https://github.com/US-EPA-CAMD/easey-common/compare/v1.1.0...v1.1.1) (2021-10-13)


### Bug Fixes

* changed logger export ([c0348f5](https://github.com/US-EPA-CAMD/easey-common/commit/c0348f5a925e83cd6c469bb4e1d522f0d0201e01))

# [1.1.0](https://github.com/US-EPA-CAMD/easey-common/compare/v1.0.2...v1.1.0) (2021-10-13)


### Bug Fixes

* changed proect dependencies ([000ad7b](https://github.com/US-EPA-CAMD/easey-common/commit/000ad7b9a3c5ec2c0816b4e95348394243484a04))


### Features

* made compatible with semantic release ([9fbc55a](https://github.com/US-EPA-CAMD/easey-common/commit/9fbc55ad9e086a35447fda284ee5f51992646442))
