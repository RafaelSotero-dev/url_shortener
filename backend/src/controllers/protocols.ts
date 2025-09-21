export interface IHttpRequest<B, P, H> {
  body?: B;
  params?: P;
  headers?: H;
}

export interface IHttpResponse<T> {
  status: number;
  body: T | undefined;
}
