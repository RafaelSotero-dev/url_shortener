export interface IDatabaseConnection {
  connect(): Promise<unknown>;
}
