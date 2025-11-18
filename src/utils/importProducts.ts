import csvData from '../data/Untitled spreadsheet - US_USD_en.csv?raw';
import { Product } from '../types/product';

interface CSVProduct {
  ProductId: string;
  'Image Url': string;
  'Video Url': string;
  'Product Desc': string;
  'Origin Price': string;
  'Discount Price': string;
  Discount: string;
  Currency: string;
  'Direct linking commission rate (%)': string;
  'Estimated direct linking commission': string;
  'Indirect linking commission rate (%)': string;
  'Estimated indirect linking commission': string;
  Sales180Day: string;
  'Positive Feedback': string;
  'Promotion Url': string;
  'Code Name': string;
  'Code Start Time': string;
  'Code End Time': string;
  'Code Value': string;
  'Code Quantity': string;
  'Code Minimum Spend': string;
}

function parseCSV(csv: string): CSVProduct[] {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map(line => {
    const values: string[] = [];
    let currentValue = '';
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === ',' && !insideQuotes) {
        values.push(currentValue);
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue);

    const product: Record<string, string> = {};
    headers.forEach((header, index) => {
      product[header] = values[index] || '';
    });

    return product as unknown as CSVProduct;
  });
}

function parsePrice(priceStr: string): number {
  return parseFloat(priceStr.replace(/[^0-9.]/g, ''));
}

function parsePercentage(percentStr: string): number {
  return parseFloat(percentStr.replace('%', ''));
}

export function loadProductsFromCSV(): Product[] {
  const csvProducts = parseCSV(csvData);

  return csvProducts.map((product, index) => ({
    id: product.ProductId,
    product_id: product.ProductId,
    image_url: product['Image Url'],
    video_url: product['Video Url'] || null,
    description: product['Product Desc'],
    origin_price: parsePrice(product['Origin Price']),
    discount_price: parsePrice(product['Discount Price']),
    discount_percentage: parsePercentage(product.Discount),
    currency: product.Currency,
    direct_commission_rate: parseFloat(product['Direct linking commission rate (%)']),
    direct_commission_amount: parsePrice(product['Estimated direct linking commission']),
    indirect_commission_rate: parseFloat(product['Indirect linking commission rate (%)']),
    indirect_commission_amount: parsePrice(product['Estimated indirect linking commission']),
    sales_180_day: parseInt(product.Sales180Day),
    positive_feedback: parsePercentage(product['Positive Feedback']),
    promotion_url: product['Promotion Url'],
    code_name: product['Code Name'] || null,
    code_start_time: product['Code Start Time'] || null,
    code_end_time: product['Code End Time'] || null,
    code_value: product['Code Value'] ? parsePrice(product['Code Value']) : null,
    code_quantity: product['Code Quantity'] ? parseInt(product['Code Quantity']) : null,
    code_minimum_spend: product['Code Minimum Spend'] ? parsePrice(product['Code Minimum Spend']) : null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
}
