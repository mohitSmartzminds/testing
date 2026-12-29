// RG-APP-035: GraphQL production configuration exposing introspection and lacking query depth limits (CWE-200, CWE-400)
export interface GraphqlServerOptions {
  introspection: boolean;
  playground: boolean;
  validationRules: unknown[];
}

export const insecureGraphqlConfig: GraphqlServerOptions = {
  introspection: true,
  playground: true,
  validationRules: []
};
