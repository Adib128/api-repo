import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from "@nestjs/common";
import { ZodValidationException } from "nestjs-zod";
import { ZodError } from "zod";

@Catch(ZodValidationException)
export class ZodFilter implements ExceptionFilter {
  catch(exception: ZodValidationException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = HttpStatus.BAD_REQUEST;

    // Use "as ZodError" to tell TS exactly what this is
    const zodError = exception.getZodError() as ZodError;

    // Use .issues (which is the standard property for ZodError)
    const formattedError = zodError.issues.reduce((acc: Record<string, string>, issue) => {
      const path = issue.path.join('.');
      acc[path] = issue.message;
      return acc;
    }, {});

    response.status(status).json({
      statusCode: status,
      message: 'Validation failed',
      errors: formattedError // Changed to "errors" to match standard naming
    });
  }
}