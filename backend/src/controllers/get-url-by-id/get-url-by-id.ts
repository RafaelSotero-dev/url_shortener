import { IHttpRequest, IHttpResponse } from '../protocols';
import { IGetUrlByIdController, IGetUrlByIdRepository } from './protocols';

export class GetUrlByIdController implements IGetUrlByIdController {
  constructor(private model: IGetUrlByIdRepository) {}

  async handler(
    request: IHttpRequest<unknown, Record<'id', string>, unknown>,
  ): Promise<IHttpResponse<string>> {
    const result = await this.model.execute(request);

    return {
      body: result,
      status: 200,
    };
  }
}
