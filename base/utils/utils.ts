
import { Platform } from "react-native";
import { API_URL } from "../../config";
import { ActionReturn, Model } from "../base-definitions";


export async function serverFetch(endpoint: string, options?: any): Promise<Response> {

    const accessToken = await getStorageItem('accessToken');
    
    // if (!accessToken || isTokenExpired(accessToken)) {
    //     emitTokenExpired();
    //     throw new Error('TOKEN_EXPIRED');
    // }
     
        return fetch(API_URL + endpoint, {
            ...options,
            headers: {
                ...options.headers,
                'Content-Type': 'application/json',
                ...(accessToken ? { 'Authorization': 'Bearer ' + accessToken } : {})
                
            }
        })
}

function baseResponse<T extends Model>(response: Response): ActionReturn<T> {
    return {
        ok: response.ok,
        status: response.status,
        statusText: response.statusText
    };
}

export async function get<T extends Model>(endpoint: string, params?: URLSearchParams  ,options?: Record<string, any>, id?: number | string, ...args: (number | string)[]): Promise<ActionReturn<T>> {

    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (endpoint.includes(':id') && id === undefined) {
        throw new Error("Missing required parameter ':id' for endpoint.");
    }
    if (id) formated = endpoint.replace(':id', String(id));


    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${formated[formated.length - 1] == '?' ? '' : '?'}${params.toString()}`;
    }

    const start = Date.now();
    const response = await serverFetch(formated, {
        'method': 'GET',
        'headers': {
            'Content-Type': 'application/json',
        },
        // 'cache': 'no-store',
        ...options
    });
    console.debug(`[debug] get: fetched to ${formated} status ${response.status} , size: ${response.headers?.get('Content-Length') ? response.headers.get('Content-Length') + " bytes" : "NaN"} - On ${Date.now() - start} ms`);

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get('Content-Type');
    if (!contentType || !contentType.includes('application/json')) {

        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: response.status,
            errores: [{
                codigo: "NON_JSON_RESPONSE",
                mensaje: "Expected JSON response but got non-JSON content."
            }]
        };

        return ret;
    }

    const json = await response.json();

    if (response.ok) {

        ret.data = json;
    } else {

        ret.error = json;
    }

    return ret;
}

export async function post<T extends Model>(endpoint: string, body: any,  params?: URLSearchParams , options?: any, id?: number | string, ...args: (number | string)[]): Promise<ActionReturn<T>> {

    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (id) formated = endpoint.replace(':id', String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        'method': 'POST',
        'headers': {
            'Content-Type': 'application/json'
        },
        'body': body ? JSON.stringify(body) : undefined,
        'cache': 'no-store',
        ...options
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get('Content-Type');
    if (!contentType || !contentType.includes('application/json')) {

        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [{
                codigo: "ERROR_INTERNO",
                mensaje: "Error interno desconocido."
            }]
        }
        return ret;
    }

    const json = await response.json();

    if (response.ok) {

        ret.data = json;
    } else {

        ret.error = json;
    }

    return ret;
}


export async function put<T extends Model>(endpoint: string, body: any, params?: URLSearchParams , options?: any, id?: number | string, ...args: (number | string)[]): Promise<ActionReturn<T>> {

    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (id) formated = endpoint.replace(':id', String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        'method': 'PUT',
        'headers': {
            'Content-Type': 'application/json'
        },
        'body': body ? JSON.stringify(body) : undefined,
        'cache': 'no-store',
        ...options
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get('Content-Type');
    if (!contentType || !contentType.includes('application/json')) {

        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [{
                codigo: "ERROR_INTERNO",
                mensaje: "Error interno desconocido."
            }]
        }
        return ret;
    }

    const json = await response.json();

    if (response.ok) {

        ret.data = json;
    } else {

        ret.error = json;
    }

    return ret;
}

export async function del<T extends Model>(
    endpoint: string,
    params?: URLSearchParams ,
    options?: any,
    id?: number | string,
    ...args: (number | string)[]
): Promise<ActionReturn<T>> {

    params = params ? new URLSearchParams(params) : undefined;

    let formated = endpoint;

    if (endpoint.includes(':id') && id === undefined) {
        throw new Error("Missing required parameter ':id' for endpoint.");
    }
    if (id) formated = endpoint.replace(':id', String(id));

    args.forEach((value, index) => {
        formated = formated.replace(`:?${index}`, String(value));
    });

    if (params) {
        formated = `${formated}${formated.includes('?') ? '&' : '?'}${params.toString()}`;
    }

    const response = await serverFetch(formated, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        },
        cache: 'no-store',
        ...options
    });

    const ret = baseResponse<T>(response);

    if (response.status === 204) {
        return ret;
    }

    const contentType = response.headers.get('Content-Type');
    if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();

        if (!text) {
            return ret;
        }

        ret.error = {
            httpStatusCode: 500,
            errores: [{
                codigo: "ERROR_INTERNO",
                mensaje: "Error interno desconocido."
            }]
        };
        return ret;
    }

    const json = await response.json();

    if (response.ok) {
        ret.data = json;
    } else {
        ret.error = json;
    }

    return ret;
}




let AsyncStorage: any;
// if (Platform.OS !== 'web') {
//   AsyncStorage = require('@react-native-async-storage/async-storage').default;
// }

// Función para guardar en storage según plataforma
export const setStorageItem = async (key: string, value: string): Promise<void> => {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
  } else {
    await AsyncStorage.setItem(key, String(value));
  }
};

// Función para obtener de storage según plataforma
export const getStorageItem = async (key: string): Promise<string | null> => {

  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  } else {
    return await AsyncStorage.getItem(key);
  }
};

// Función para eliminar de storage según plataforma
export const removeStorageItem = async (key: string): Promise<void> => {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
  } else {
    await AsyncStorage.removeItem(key);
  }
};

// export const isTokenExpired = (token: string | null): boolean => {

//   try {
//     if(!token) return true
//     const decoded: any = jwtDecode(token);
//     const now = Date.now() / 1000;
//     return !decoded.exp || decoded.exp <= now;
//   } catch {
//     return true;
//   }
  
// };

export const getUserDisplayName = (fullName:string | undefined) => {
  if (fullName) {
    return fullName
      .split(' ')
      .map((part: string) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ');
  }
  return null;
};


