# Vulnerable Dependencies & Supply-Chain Notes

> **Safety Notice:** Do **not** run `npm install` or `pip install` inside `vulnerable-dependencies/`. These manifests are strictly for static SCA (`OSV-Scanner`, `Trivy`, `npm audit`) and supply-chain heuristic testing.

## Verified npm Advisories (`vulnerable-dependencies/package.json`)

| Package | Version | Verified Advisory / CVE | Issue Summary | Fixed Version |
| :--- | :--- | :--- | :--- | :--- |
| `lodash` | `4.17.15` | `CVE-2020-8203`, `CVE-2021-23337` | Prototype pollution & template command injection | `>= 4.17.21` |
| `minimist` | `1.2.5` | `CVE-2021-44906` | Prototype pollution via crafted CLI arguments | `>= 1.2.6` |
| `axios` | `0.21.1` | `CVE-2021-3749`, `CVE-2020-28168` | ReDoS in trim utility & SSRF via proxy/redirect | `>= 0.21.2` |
| `handlebars` | `4.7.6` | `CVE-2021-23369`, `CVE-2021-23383` | Template compilation RCE & prototype pollution | `>= 4.7.7` |
| `serialize-javascript` | `2.1.2` | `CVE-2020-7660` | Arbitrary code execution via serialized functions | `>= 3.1.0` |

## Verified PyPI Advisories (`vulnerable-dependencies/requirements.txt`)

| Package | Version | Verified Advisory / CVE | Issue Summary | Fixed Version |
| :--- | :--- | :--- | :--- | :--- |
| `Flask` | `0.12.2` | `CVE-2018-1000656` (`GHSA-562c-5r94-xh97`) | Memory exhaustion DoS via JSON handling | `>= 0.12.3` |
| `Jinja2` | `2.10` | `CVE-2019-8341` (`GHSA-f6pv-j8mr-w6rr`) | Template injection via `from_string()` | `>= 2.10.1` |
| `PyYAML` | `3.13` | `CVE-2017-18342` (`GHSA-rprw-h62v-c2w7`) | Arbitrary code execution via `yaml.load()` | `>= 5.4` |
| `urllib3` | `1.24.1` | `CVE-2018-25091` (`GHSA-34jh-p97f-mpxf`) | Authorization header leak across redirects | `>= 1.24.2` |

## Supply-Chain & Hygiene Indicators

- **Unpinned versions**: `"debug": "*"` and `"express": "^4.17.1"` in `package.json`; unpinned `pillow` in `requirements.txt`.
- **Insecure dependency sources**: `http://packages.example.invalid/...` tarball URL in `package.json` and `--extra-index-url http://pypi.example.invalid/simple` in `requirements.txt`.
- **Typosquatting indicator**: `lodahs-helper` (synthetic placeholder resembling `lodash`).
- **Dependency confusion indicator**: Unscoped/private-looking `@repoguard-internal/core-auth` without `.npmrc` registry scoping.
- **Unsafe lifecycle script**: `postinstall` script hook in `package.json`.
- **Transitive risk (`package-lock.json`)**: `express@4.17.1` resolves transitive `qs@6.7.0` (`CVE-2022-24999`, prototype pollution / DoS fixed in `>= 6.7.3`).

## Verified Go Advisories (`vulnerable-dependencies/go.mod`)

| Module | Version | Verified Advisory / CVE | Issue Summary | Fixed Version |
| :--- | :--- | :--- | :--- | :--- |
| `golang.org/x/text` | `v0.3.7` | `CVE-2022-32149` | Quadratic BCP 47 Accept-Language DoS | `>= v0.3.8` |
| `github.com/dgrijalva/jwt-go` | `v3.2.0+incompatible` | `CVE-2020-26160` | Audience claim verification bypass (archived package) | Migrate to `golang-jwt/jwt/v5` |

## Verified Java Maven Advisories (`vulnerable-dependencies/pom.xml`)

| Artifact | Version | Verified Advisory / CVE | Issue Summary | Fixed Version |
| :--- | :--- | :--- | :--- | :--- |
| `org.apache.logging.log4j:log4j-core` | `2.14.1` | `CVE-2021-44228` | Log4Shell JNDI lookup remote code execution | `>= 2.17.1` |
| `org.springframework:spring-beans` | `5.3.17` | `CVE-2022-22965` | Spring4Shell data-binding RCE | `>= 5.3.18` |
| `com.fasterxml.jackson.core:jackson-databind` | `2.9.8` | `CVE-2019-12384` | Polymorphic deserialization RCE | `>= 2.13.x` |
