
export const SuccessStatus: readonly number[] = [200, 201];
export const FailureStatus: readonly number[] = [400, 401, 403, 404, 500, 503];

export interface Model {
    id?: number | undefined;
    uid?: string;
    periodStart?: string;
    periodEnd?: string;
    active?: boolean;

    createdBy?: string;
    createdAt?: string;
    modifiedBy?: string;
    modifiedAt?: string;
}

export interface ServerError {
    httpStatusCode: number;
    errores: {
        codigo: string;
        mensaje: string;
    }[];
}

export interface ServerPageable {
    mode: 'OFFSET';
    number: number;
    size: number;
    sort: {
        orderBy?: string[];
    };
}
export interface ServerPage<T extends Model> {
    content: T[];
    empty: boolean;
    numberOfElements: number;
    offset: number;
    pageNumber: number;
    pageable: ServerPageable;
    size: number;
    totalPages: number;
    totalSize: number;
}

export interface ActionReturn<T extends Model> {
    ok: boolean;
    status: number;
    statusText: string;

    data?: ServerPage<T> | T[] | T ;
    message?: string;
    error?: ServerError;
}

export interface Option {
    value: any;
    label: string;
    disabled?: boolean;
}

