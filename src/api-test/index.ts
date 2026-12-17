/**
* BP-api-serverless
* Created by LoiNV <loinv@vitalify.asia> on 2024/10/09
* Copyright (c) 2024年 OMRON HEALTHCARE Co.,Ltd. All rights reserved.
*/

import { responseAPIGatewaySuccess } from '/opt/shared';
import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

// No middleware: the response goes straight to API Gateway, so body must already be a string.
async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  return responseAPIGatewaySuccess({
    message: 'MySQL Common Methods Test Completed Successfully1',
    data: {},
  });
}

export { handler };
