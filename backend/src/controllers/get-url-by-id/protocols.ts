import { IHttpRequest, IHttpResponse } from '../protocols';

export interface IGetUrlByIdController {
  handler(
    request: IHttpRequest<unknown, Record<'id', string>, unknown>,
  ): Promise<IHttpResponse<string>>;
}

export interface IGetUrlByIdRepository {
  execute(
    request: IHttpRequest<unknown, Record<'id', string>, unknown>,
  ): Promise<string>;
}
