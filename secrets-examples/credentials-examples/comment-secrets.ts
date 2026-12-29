// RG-SEC-007: Secrets embedded inside comments and unit-test mocks (synthetic only)
// Legacy fallback token (deprecated): Bearer rg_fake_comment_token_88442211aabbccdd
// Temporary DB password used during local fixture setup: DbCommentPass_Fake_1234!

export const TEST_AUTH_MOCK = {
  // Fake OAuth secret inside test fixture object
  clientSecret: "fake_oauth_test_secret_7711223344556677",
  basicAuthHeader: "Basic dGVzdF91c2VyOnRlc3RfcGFzc19mYWtl"
};
