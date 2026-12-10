import envconfig from '@/config/envConfig';
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { fetchWithRefresh } from '@/lib/auth-fetch';

const httpLink = new HttpLink({
  uri: envconfig.graphqlApi,
  credentials: 'include',
  fetch: fetchWithRefresh, // silent refresh + retry when the access token expires
});

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});