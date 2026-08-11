import { QuickSightClient, CreateDataSetCommand } from '@aws-sdk/client-quicksight';
const account=process.env.AWS_ACCOUNT_ID; const source=process.env.QUICKSIGHT_DATA_SOURCE_ARN;
if(!account||!source) throw new Error('Define AWS_ACCOUNT_ID y QUICKSIGHT_DATA_SOURCE_ARN');
const client=new QuickSightClient({region:process.env.AWS_REGION||'us-east-1'});
const input={AwsAccountId:account,DataSetId:'sales-executive-dashboard',Name:'Sales Executive Dashboard Dataset',ImportMode:'SPICE',PhysicalTableMap:{SalesFact:{RelationalTable:{DataSourceArn:source,Schema:'public',Name:'fact_sales',InputColumns:[{Name:'total_amount',Type:'DECIMAL'},{Name:'cost',Type:'DECIMAL'},{Name:'quantity',Type:'INTEGER'}]}}},LogicalTableMap:{SalesAnalysis:{Alias:'Sales Analysis',Source:{PhysicalTableId:'SalesFact'},DataTransforms:[{CreateColumnsOperation:{Columns:[{ColumnName:'GrossMargin',ColumnId:'gross-margin',Expression:'ifelse({total_amount}=0,0,({total_amount}-{cost}*{quantity})/{total_amount}*100)'}]}}]}}};
console.log(await client.send(new CreateDataSetCommand(input)));
