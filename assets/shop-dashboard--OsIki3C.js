var e=`import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  Badge, Button, ButtonGroup, Card, CardBody, CardHeader, Chart, chartColor, ChartTooltip, EmptyState, Flex, Grid,
  Heading, Pagination, Progress, SortHeader, Stack, Stat, Table, Text, TextField, useTable, type BadgeProps,
} from '@manora-ui/react';

const euro = (value: number, digits = 0) =>
  value.toLocaleString('en-GB', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits,
  });

const periods = {
  week: {
    name: 'This week', before: 'last week', orders: 184, ordersChange: 12, salesChange: 8, returns: 6, returnsChange: -3,
    sales: [
      { label: 'Mon', sales: 920 }, { label: 'Tue', sales: 1080 }, { label: 'Wed', sales: 870 }, { label: 'Thu', sales: 1240 },
      { label: 'Fri', sales: 1610 }, { label: 'Sat', sales: 1930 }, { label: 'Sun', sales: 1370 },
    ],
  },
  month: {
    name: 'This month', before: 'last month', orders: 742, ordersChange: -4, salesChange: 3, returns: 31, returnsChange: 5,
    sales: [
      { label: 'Week 1', sales: 7420 }, { label: 'Week 2', sales: 8150 }, { label: 'Week 3', sales: 6980 }, { label: 'Week 4', sales: 9020 },
    ],
  },
};
type Period = keyof typeof periods;

const bestSellers = [
  { name: 'Coffee mug', sold: 64 },
  { name: 'Linen towel', sold: 47 },
  { name: 'Wooden spoon', sold: 38 },
  { name: 'Glass jar', sold: 21 },
];

const statusColor: Record<string, NonNullable<BadgeProps['color']>> = {
  Open: 'warning', Paid: 'primary', Sent: 'success', Returned: 'neutral',
};
const customers = ['Anna Berg', 'Tom Fischer', 'Mali Suk', 'Lena Koch', 'Omar Haddad', 'Eva Lind', 'Paul Meyer', 'Nina Rossi'];
const orders = Array.from({ length: 24 }, (_, i) => ({
  id: 1048 - i,
  customer: customers[(i * 3) % customers.length]!,
  status: ['Open', 'Paid', 'Sent', 'Sent', 'Returned'][(i * 2) % 5]!,
  total: 14 + ((i * 37) % 95) + 0.9,
}));

const change = (percent: number, before: string) => ({
  change: \`\${Math.abs(percent)}% \${percent < 0 ? 'less' : 'more'} than \${before}\`,
  trend: percent < 0 ? 'down' : 'up',
} as const);

function Orders() {
  const [search, setSearch] = useState('');
  const found = useMemo(
    () => orders.filter(({ id, customer, status }) => (
      \`\${id} \${customer} \${status}\`.toLowerCase().includes(search.trim().toLowerCase())
    )),
    [search],
  );
  const table = useTable(found, { defaultSort: { key: 'id', direction: 'descending' }, pageSize: 6 });
  return (
    <Card variant="outline">
      <CardHeader>
        <Flex justify="between" align="center" gap={3} wrap>
          <Heading level={2} size="md">Orders</Heading>
          <TextField
            label="Search orders" type="search" size="sm" placeholder="Name, number or status" value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Flex>
      </CardHeader>
      <CardBody>
        {found.length === 0 ? (
          <EmptyState
            title="No orders found" description="Try another name, number or status."
            actions={<Button variant="outline" onClick={() => setSearch('')}>Show all orders</Button>}
          />
        ) : (
          <Stack gap={4}>
            <Table caption="Orders" hideCaption>
              <thead>
                <tr>
                  <SortHeader {...table.header('id')}>Order</SortHeader>
                  <SortHeader {...table.header('customer')}>Customer</SortHeader>
                  <SortHeader {...table.header('status')}>Status</SortHeader>
                  <SortHeader {...table.header('total')} data-numeric>Total</SortHeader>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td><Badge color={statusColor[order.status]}>{order.status}</Badge></td>
                    <td data-numeric>{euro(order.total, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Pagination {...table.pagination} size="sm" showRange />
          </Stack>
        )}
      </CardBody>
    </Card>
  );
}

export default function ShopDashboard() {
  const [period, setPeriod] = useState<Period>('week');
  const { name, before, sales, ...numbers } = periods[period];
  const total = sales.reduce((sum, item) => sum + item.sales, 0);
  return (
    <Stack gap={5} padding={5}>
      <Flex justify="between" align="center" gap={3} wrap>
        <Stack gap={1}>
          <Heading level={1} size="xl">Shop</Heading>
          <Text color="muted">How the shop is doing (example data)</Text>
        </Stack>
        <ButtonGroup variant="pill" size="sm" aria-label="Period">
          <Button selected={period === 'week'} onClick={() => setPeriod('week')}>Week</Button>
          <Button selected={period === 'month'} onClick={() => setPeriod('month')}>Month</Button>
        </ButtonGroup>
      </Flex>

      <Grid minChildWidth={200} gap={4}>
        <Stat
          variant="outline" label="Sales" value={euro(total)} {...change(numbers.salesChange, before)}
          changeColor={numbers.salesChange < 0 ? 'danger' : 'success'}
        />
        <Stat
          variant="outline" label="Orders" value={numbers.orders} {...change(numbers.ordersChange, before)}
          changeColor={numbers.ordersChange < 0 ? 'danger' : 'success'}
        />
        <Stat variant="outline" label="Average order" value={euro(total / numbers.orders, 2)} description={name} />
        <Stat
          variant="outline" label="Returns" value={numbers.returns} {...change(numbers.returnsChange, before)}
          changeColor={numbers.returnsChange < 0 ? 'success' : 'danger'}
        />
      </Grid>

      <Grid minChildWidth={300} gap={4}>
        <Card variant="outline">
          <CardBody>
            <Chart
              title="Sales in euros" description={name} height={280}
              table={(
                <Table caption={\`Sales, \${name.toLowerCase()}\`} hideCaption size="sm">
                  <thead><tr><th scope="col">Time</th><th scope="col" data-numeric>Sales</th></tr></thead>
                  <tbody>
                    {sales.map((item) => <tr key={item.label}><td>{item.label}</td><td data-numeric>{euro(item.sales)}</td></tr>)}
                  </tbody>
                </Table>
              )}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sales} margin={{ top: 8, right: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="label" tickLine={false} />
                  <YAxis width={48} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} formatter={(value) => euro(Number(value))} />
                  <Bar dataKey="sales" name="Sales" fill={chartColor(1)} radius={[4, 4, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </Chart>
          </CardBody>
        </Card>
        <Card variant="outline">
          <CardHeader><Heading level={2} size="md">Best sellers</Heading></CardHeader>
          <CardBody>
            <Stack gap={4}>
              {bestSellers.map((product) => (
                <Progress key={product.name} label={product.name} value={product.sold} max={80} showValue formatValue={(sold) => \`\${sold} sold\`} />
              ))}
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Orders />
    </Stack>
  );
}
`;export{e as default};