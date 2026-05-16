class HttpException extends Error {
  status: number;
  body: Record<string, any>;
  constructor(status: number, body: Record<string, any>) {
    super(JSON.stringify(body));
    this.status = status;
    this.body = body;
  }
}

export default HttpException;