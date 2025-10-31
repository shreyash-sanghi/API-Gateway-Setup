// import axios from 'axios';

// const services = {
//     auth: process.env.AUTH_SERVICE_URL || 'http://localhost:4001',
// };

// // ✅ Create axios instances for each service
// const createServiceClient = (baseURL, serviceName) => {
//     console.log("Base URL:", baseURL);

//     const client = axios.create({
//         baseURL,
//         timeout: 10000,
//         headers: { 'Content-Type': 'application/json' },
//     });

//     // Interceptors (optional)
//     client.interceptors.request.use(
//         (config) => config,
//         (error) => {
//             console.error(`Request error to ${serviceName}:`, error);
//             return Promise.reject(error);
//         }
//     );

//     client.interceptors.response.use(
//         (response) => response,
//         (error) => {
//             console.error(`Response error from ${serviceName}:`, {
//                 status: error.response?.status,
//                 message: error.message,
//                 url: error.config?.url,
//             });
//             return Promise.reject(error);
//         }
//     );

//     return client;
// };

// export const serviceClients = {
//     auth: createServiceClient(`${services.auth}/api/v1/user`, 'auth'),
// };

// // ✅ Generic proxy function
// export const proxyRequest = async (
//     serviceName,
//     method,
//     path,
//     data = null,
//     headers = {},
//     params = {}
// ) => {
//     try {
//         console.log(`Proxying request to ${serviceName}: ${method} ${path}`);

//         const client = serviceClients[serviceName];
//         if (!client) {
//             throw new Error(`Service ${serviceName} not configured`);
//         }

//         // Merge headers (forward all headers if exist)
//         const requestHeaders = {
//             ...headers,
//             'X-Gateway-Request': 'true',
//             'Content-Type': 'application/json',
//         };

//         const config = {
//             method,
//             url: path,
//             headers: requestHeaders,
//         };

//         if (data) config.data = data;
//         if (params && Object.keys(params).length > 0) config.params = params;

//         const response = await client(config);
//         return response.data;

//     } catch (error) {
//         console.error(`Proxy request failed for ${serviceName}:`, { method, path });

//         if (error.code === 'ECONNREFUSED') {
//             const e = new Error(`Service ${serviceName} is unavailable`);
//             e.code = 'ECONNREFUSED';
//             throw e;
//         }

//         if (error.response) {
//             const e = new Error(error.response.data?.message || error.message);
//             e.status = error.response.status;
//             e.data = error.response.data;
//             throw e;
//         }

//         const e = new Error(`Failed to communicate with ${serviceName} service`);
//         throw e;
//     }
// };


import axios from 'axios';

// ✅ Step 1: Service configuration
const services = {
  auth: (process.env.AUTH_SERVICE_URL || 'http://localhost:4001').split(',').map(u => u.trim()),
  createShort: (process.env.CREATE_URL_SERVERS ||
    'http://localhost:4002/api/v1/url,http://localhost:5002/api/v1/url,http://localhost:6002/api/v1/url'
  ).split(',').map(u => u.trim()),
  getShort: (process.env.GET_SHORT_SERVERS ||
    'http://localhost:4003/api/v1/url,http://localhost:5003/api/v1/url,http://localhost:6003/api/v1/url'
  ).split(',').map(u => u.trim()),
};

// ✅ Step 2: Round robin tracker
const roundRobinIndex = { auth: 0, createShort: 0, getShort: 0 };

// ✅ Step 3: Get next server (round robin)
const getNextServer = (serviceName) => {
  const servers = services[serviceName];
  if (!servers || servers.length === 0)
    throw new Error(`No servers configured for ${serviceName}`);

  if (servers.length === 1) return servers[0];

  const index = roundRobinIndex[serviceName] % servers.length;
  roundRobinIndex[serviceName]++;
  return servers[index];
};

// ✅ Step 4: Create axios client (same as your logic)
const createServiceClient = (baseURL, serviceName) => {
  console.log(`🔗 Using base URL for ${baseURL}:`);

  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
  });

  client.interceptors.request.use(
    (config) => config,
    (error) => {
      console.error(`Request error to ${serviceName}:`, error);
      return Promise.reject(error);
    }
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error(`Response error from ${serviceName}:`, {
        status: error.response?.status,
        message: error.message,
        url: error.config?.url,
      });
      return Promise.reject(error);
    }
  );

  return client;
};

export const serviceClients = {
  auth: createServiceClient(`${getNextServer('auth')}/api/v1/user`, 'auth'),
};

export const proxyRequest = async (serviceName, method, path, data = null, headers = {}, params = {}) => {
  try {
    let client;
    if (serviceName === 'createShort' || serviceName === 'getShort') {
      const baseURL = getNextServer(serviceName);
      client = createServiceClient(baseURL, serviceName);
    } else {
      client = serviceClients[serviceName];
    }

    if (!client) throw new Error(`Service ${serviceName} not configured`);

    const requestHeaders = {
      ...headers,
      'X-Gateway-Request': 'true',
      'Content-Type': 'application/json',
    };
    console.log(path , " path ");
    const config = {
      method,
      url: path,
      headers: requestHeaders,
    };

    if (data) config.data = data;
    if (params && Object.keys(params).length > 0) config.params = params;

    const response = await client(config);
    return response.data;

  } catch (error) {
    console.error(`❌ Proxy request failed for ${serviceName}:`, { method, path });

    if (error.code === 'ECONNREFUSED') {
      const e = new Error(`Service ${serviceName} is unavailable`);
      e.code = 'ECONNREFUSED';
      throw e;
    }

    if (error.response) {
      const e = new Error(error.response.data?.message || error.message);
      e.status = error.response.status;
      e.data = error.response.data;
      throw e;
    }

    const e = new Error(`Failed to communicate with ${serviceName} service`);
    throw e;
  }
};
