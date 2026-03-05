/*
{
  "useraddress": "70 Atlantic Ave",
  "userid": 171,
  "useremail": "bongpooh939@gmail.com",
  "userphone": "6962242938",
  "usercity": "Long Beach",
  "userstate": "CA",
  "userzip": "90802",
  "logo": "https:\/\/dev.orderzone.net\/assets\/uploaded_image\/restaurant\/thumbs\/171_20201002042121_logo.jpg",
  "type": "1",
  "username": "My Pizzaabar",
  "service_fee": 0,
  "service_fee_type": "percentage",
  "tax": 9.25,
  "res_review_starrating": 5,
  "res_sales_volume_starrating": 0,
  "res_complete_orders_starrating": "0",
  "valor": {
    "is_valor_enable": 1,
    "valor_pin": "QWizNBuOpoNSW",
    "valor_key": "lo196Pj5Vw1pScye.",
    "valor_epi": "2319923425",
    "is_use_default_valor": 0
  },
  "token": "113|ZDb5ZP8jHXHrgmc8EKnL8MHIFMnHH6ZFLUttDDO6e6234a63"
}
 */
export type User = {
  useraddress: string;
  userid: number;
  useremail: string;
  userphone: string;
  usercity: string;
  userstate: string;
  userzip: string;
  logo: string;
  type: string;
  username: string;
  service_fee: number;
  service_fee_type: string;
  tax: number;
  res_review_starrating: number;
  res_sales_volume_starrating: number;
  res_complete_orders_starrating: string;
  valor: {
    is_valor_enable: number;
    valor_pin: string;
    valor_key: string;
    valor_epi: string;
    is_use_default_valor: number;
  };
  token: string;
};
