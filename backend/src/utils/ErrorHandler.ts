export class ErrorHandler extends Error {
  constructor(
    msg: string,
    public status: number,
  ) {
    super(msg);
    this.status = status;
  }
}
