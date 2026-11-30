import boto3,json,os
ddb=boto3.resource('dynamodb').meta.client
def handler(event,context):
    failed=[]
    for record in event['Records']:
        order=json.loads(record['body'])
        try:
            ddb.transact_write_items(TransactItems=[
                {'Update':{'TableName':os.environ['TABLE'],'Key':{'id':'product-001'},'UpdateExpression':'SET stock = stock - :q','ConditionExpression':'stock >= :q','ExpressionAttributeValues':{':q':1}}},
                {'Update':{'TableName':os.environ['TABLE'],'Key':{'id':order['id']},'UpdateExpression':'SET #s = :done','ConditionExpression':'#s = :pending','ExpressionAttributeNames':{'#s':'status'},'ExpressionAttributeValues':{':done':'CONFIRMED',':pending':'PENDING'}}}
            ])
            print(json.dumps({'orderId':order['id'],'status':'CONFIRMED','quantity':1}))
        except ddb.exceptions.TransactionCanceledException:
            existing=ddb.get_item(TableName=os.environ['TABLE'],Key={'id':order['id']},ConsistentRead=True).get('Item',{})
            if existing.get('status')!='CONFIRMED': failed.append({'itemIdentifier':record['messageId']})
    return {'batchItemFailures':failed}
