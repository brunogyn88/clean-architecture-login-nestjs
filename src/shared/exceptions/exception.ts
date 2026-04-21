export class Exception extends Error {
  private readonly context: string;
  private readonly externalMessage: string;
  private readonly internalMessage: string;
  public constructor(
    internalMessage: string,
    externalMessage?: string,
    context?: string,
  ) {
    super(internalMessage);
    this.internalMessage = internalMessage;
    this.externalMessage = externalMessage || '';
    this.context = context || '';
    this.name = Exception.name;
  }

  public getExternalMessage(): string {
    return this.externalMessage;
  }

  public getInternalMessage(): string {
    return this.internalMessage;
  }

  public getContext(): string {
    return this.context;
  }
}
