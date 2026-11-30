
import { Platform } from "react-native";
import { API_AUTH_URL, API_URL } from "../../config";
import { ActionReturn, Model } from "../base-definitions";

let refreshPromise: Promise<string | null> | null = null;

async function getNewAccessToken(): Promise<string | null> {
    if (!refreshPromise) {
        refreshPromise = refreshAccessToken();

        refreshPromise.finally(() => {
            refreshPromise = null;
        });
    }

    return refreshPromise;
}

export async function serverFetch(
    endpoint: string,
    options: RequestInit = {},
    retry = true,
    url = API_URL
): Promise<Response> {

    const accessToken = await getStorageItem('accessToken');

    const response = await fetch(url + endpoint, {
        ...options,
        headers: {
            ...options.headers,
            'Content-Type': 'application/json',
            ...(accessToken
                ? {
                    Authorization: `Bearer ${accessToken}`,
                }
                : {}),
        },
    });

    if (
        response.status === 401 &&
        retry
    ) {
        const responseClone = response.clone();

        try {
            const responseJson = await responseClone.json();

            if (
                responseJson.detail?.[0]?.type === 'ACCESS_TOKEN_INVALIDO'
            ) {
                const newAccessToken = await getNewAccessToken();

                if (!newAccessToken) {
                    console.error('[auth] Unable to refresh access token');
                    return response;
                }

                return serverFetch(endpoint, options, false);
            }
        } catch {
            // La respuesta no era JSON, devolvemos la respuesta original.
        }
    }

    return response;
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




const refreshAccessToken = async (): Promise<string | null> => {
    const refreshToken = await getStorageItem('refreshToken');

    if (!refreshToken) {
        return null;
    }

    try {
        const response = await fetch(`${API_AUTH_URL}/oauth/access_token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'refresh_token',
                refresh_token: refreshToken,
            }).toString(),
        });

        if (!response.ok) {
            console.error(
                `[auth] Refresh token failed: ${response.status} ${response.statusText}`
            );

            return null;
        }

        const json = await response.json();

        const newAccessToken = json.access_token;

        if (!newAccessToken) {
            console.error('[auth] Refresh response does not contain access_token');
            return null;
        }

        await setStorageItem('accessToken', newAccessToken);

        // Si el backend devuelve un nuevo refresh_token,
        // también lo actualizamos.
        if (json.refresh_token) {
            await setStorageItem('refreshToken', json.refresh_token);
        }

        return newAccessToken;
    } catch (error) {
        console.error('[auth] Error refreshing access token:', error);
        return null;
    }
};


let AsyncStorage: any;
if (Platform.OS !== 'web') {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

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


export const getUserDisplayName = (fullName:string | undefined) => {
  if (fullName) {
    return fullName
      .split(' ')
      .map((part: string) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ');
  }
  return null;
};

export async function postFile(formData: FormData, retry = true): Promise<Response> {

    const accessToken = await getStorageItem('accessToken');

    const response = await fetch(API_URL + "/ocr/ticket", {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

    if (
        response.status === 401 &&
        retry
    ) {
        const responseClone = response.clone();

        try {
            const responseJson = await responseClone.json();

            if (
                responseJson.detail?.[0]?.type === 'ACCESS_TOKEN_INVALIDO'
            ) {
                const newAccessToken = await getNewAccessToken();

                if (!newAccessToken) {
                    console.error('[auth] Unable to refresh access token');
                    return response;
                }

                return postFile(formData, false);
            }
        } catch {
            // La respuesta no era JSON, devolvemos la respuesta original.
        }
    }

    return response;
}