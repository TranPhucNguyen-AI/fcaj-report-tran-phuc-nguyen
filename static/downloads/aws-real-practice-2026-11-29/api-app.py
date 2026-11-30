import boto3,os,json,uuid
from boto3.dynamodb.conditions import Attr
table=boto3.resource('dynamodb').Table(os.environ['TABLE'])
sqs=boto3.client('sqs')
def handler(event,context):
    method=event.get('requestContext',{}).get('http',{}).get('method','GET')
    path=event.get('rawPath','/product')
    if method=='POST' and path=='/order':
        order_id='order-'+str(uuid.uuid4())[:8]
        item={'id':order_id,'productId':'product-001','quantity':1,'status':'PENDING'}
        table.put_item(Item=item,ConditionExpression=Attr('id').not_exists())
        sqs.send_message(QueueUrl=os.environ['QUEUE_URL'],MessageBody=json.dumps(item))
        result=item; status=202
    else:
        key=path.rsplit('/',1)[-1] if path.startswith('/order/') else 'product-001'
        result=table.get_item(Key={'id':key},ConsistentRead=True).get('Item',{'error':'not found'})
        status=404 if 'error' in result else 200
    print(json.dumps({'operation':method+' '+path,'statusCode':status,'result':result},default=str))
    return {'statusCode':status,'headers':{'content-type':'application/json'},'body':json.dumps(result,default=str)}
