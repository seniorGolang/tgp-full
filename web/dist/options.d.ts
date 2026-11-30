import { type ErrorDecoder, type HTTPErrorDecoder } from './error';
export type ClientOptions = {
    url: string;
    clientName: string;
    errorDecoder?: ErrorDecoder;
    httpErrorDecoder?: HTTPErrorDecoder;
    headers?: Record<string, string> | (() => Record<string, string> | Promise<Record<string, string>>);
    idGeneratorFn?: () => string;
};
//# sourceMappingURL=options.d.ts.map