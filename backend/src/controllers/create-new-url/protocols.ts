import { IHttpRequest, IHttpResponse } from '../protocols';

export interface ICreateURLController {
  handler(
    body: IHttpRequest<Record<'url', string>, unknown, unknown>,
  ): Promise<IHttpResponse<string>>;
}

export interface ICreateURLRepository {
  execute(
    body: IHttpRequest<Record<'url', string>, unknown, unknown>,
  ): Promise<Record<'id', string> | unknown>;
}
