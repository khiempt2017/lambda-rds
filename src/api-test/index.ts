/**
* BP-api-serverless
* Created by LoiNV <loinv@vitalify.asia> on 2024/10/09
* Copyright (c) 2024年 OMRON HEALTHCARE Co.,Ltd. All rights reserved.
*/

import { LoggerService, MailsMySQLService } from '/opt/services';
import { middy, doNotWaitForEmptyEventLoop, interceptorMiddleware, loggingMiddleware } from '/opt/middlewares';
import { responseSuccess, responseError } from '/opt/shared';
import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

async function lambdaHandler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
 return responseSuccess({
      message: 'MySQL Common Methods Test Completed Successfully',
      data: {
      }
    });
  
}

const handler = middy(lambdaHandler)
  // .use(interceptorMiddleware())
  // .use(loggingMiddleware())
  // .use(doNotWaitForEmptyEventLoop({ runOnError: true }))

export { handler };
