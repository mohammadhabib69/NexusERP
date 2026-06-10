/**
 * Standard error for server actions following Railway Oriented Programming.
 */
export class ActionError extends Error {
  constructor(
    message: string,
    public code: string = "UNKNOWN_ERROR",
    public statusCode: number = 400
  ) {
    super(message);
    this.name = "ActionError";
  }
}

export type ActionSuccess<T = unknown> = {
  success: true;
  data: T;
  message?: string;
};

export type ActionFailure = {
  success: false;
  error: string;
  code?: string;
};

export type ActionResult<T = unknown> = ActionSuccess<T> | ActionFailure;

export function actionSuccess<T>(data: T, message?: string): ActionSuccess<T> {
  return { success: true, data, message };
}

export function actionFailure(error: string, code?: string): ActionFailure {
  return { success: false, error, code };
}
