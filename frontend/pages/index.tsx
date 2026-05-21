import { useEffect, useMemo, useState } from 'react';
import Button from 'antd/lib/button';
import Card from 'antd/lib/card';
import Col from 'antd/lib/col';
import Form from 'antd/lib/form';
import Input from 'antd/lib/input';
import InputNumber from 'antd/lib/input-number';
import Row from 'antd/lib/row';
import Space from 'antd/lib/space';
import Table from 'antd/lib/table';
import Typography from 'antd/lib/typography';
import message from 'antd/lib/message';
import Switch from 'antd/lib/switch';
import type { ColumnsType } from 'antd/lib/table';

const { Title, Text } = Typography;

type CheckoutFormValues = {
  item_id: string;
  item_price: number;
  use_voucher: boolean;
  voucher_code: string;
};

type AuthData = {
  id: string;
  username: string;
};

type RandomUser = {
  key: string;
  name: string;
  location: string;
  email: string;
  age: number;
  phone: string;
  cell: string;
  picture: string[];
};

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const manipulateArray = (warna: string[], baju: string[], status: string[]) => {
  return warna.map((w, i) => {
    const item = baju[i % baju.length];
    const state = status[i % status.length];
    return `${capitalize(item)} ${capitalize(w)} ${capitalize(state)}`;
  }); 
};

const initialCheckout: CheckoutFormValues = {
  item_id: 'item-001',
  item_price: 5000000,
  use_voucher: true,
  voucher_code: 'DISKON50',
};

const columns: ColumnsType<RandomUser> = [
  { title: 'Nama', dataIndex: 'name', key: 'name' },
  { title: 'Umur', dataIndex: 'age', key: 'age' },
  { title: 'Alamat', dataIndex: 'location', key: 'location' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'No. Telepon 1', dataIndex: 'phone', key: 'phone' },
  { title: 'No. Telepon 2', dataIndex: 'cell', key: 'cell' },
  {
    title: 'Gambar',
    key: 'picture',
    render: (_, record) => (
      <img src={record.picture[0]} alt={record.name} style={{ width: 64, borderRadius: 8 }} />
    ),
  },
];

export default function Home() {
  const [checkoutResult, setCheckoutResult] = useState<any>(null);
  const [authState, setAuthState] = useState<AuthData | null>(null);
  const [randomUsers, setRandomUsers] = useState<RandomUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [authUsername, setAuthUsername] = useState('');

  const arrayOutput = manipulateArray(
    ['merah', 'kuning', 'hijau', 'pink', 'ungu'],
    ['baju', 'celana', 'topi', 'jaket', 'sepatu'],
    ['Diskon', 'Sale', 'Diskon', 'Sale', 'Sale']
  );

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return randomUsers;
    const lower = searchTerm.toLowerCase();
    return randomUsers.filter((item) =>
      [item.name, item.location, item.email, item.phone, item.cell].some((value) => value.toLowerCase().includes(lower))
    );
  }, [randomUsers, searchTerm]);

  const fetchRandomUsers = async (page = 1, results = 10) => {
    setLoadingUsers(true);
    try {
      const response = await fetch(`https://randomuser.me/api?results=${results}&page=${page}`);
      const json = await response.json();
      const data: RandomUser[] = json.results.map((item: any) => ({
        key: item.login.uuid,
        name: `${item.name.title}, ${item.name.first} ${item.name.last}`,
        location: `${item.location.street.number},${item.location.street.name}, ${item.location.city},${item.location.state}, ${item.location.country}`,
        email: item.email,
        age: item.registered.age,
        phone: item.phone,
        cell: item.cell,
        picture: [item.picture.large, item.picture.medium, item.picture.thumbnail],
      }));
      setRandomUsers(data);
    } catch (error) {
      message.error('Gagal memuat data random user');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchRandomUsers();
  }, []);

  const handleCheckout = async (values: CheckoutFormValues) => {
    try {
      const response = await fetch('http://localhost:8080/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      setCheckoutResult(data);
      message.success('Checkout berhasil dihitung');
    } catch (error) {
      message.error('Gagal memproses checkout');
    }
  };

  const fetchMe = async () => {
    try {
      const response = await fetch('http://localhost:8080/auth/me', {
        credentials: 'include',
      });
      if (!response.ok) {
        setAuthState(null);
        return;
      }
      const json = await response.json();
      setAuthState(json);
    } catch {
      setAuthState(null);
    }
  };

  const handleLogin = async () => {
    if (!authUsername.trim()) {
      message.warning('Masukkan username terlebih dahulu');
      return;
    }
    try {
      const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: authUsername }),
      });
      if (!response.ok) {
        message.error('Login gagal');
        return;
      }
      await fetchMe();
      message.success('Login berhasil');
    } catch {
      message.error('Login error');
    }
  };

  const handleLogout = async () => {
    await fetch('http://localhost:8080/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    setAuthState(null);
    message.success('Logout berhasil');
  };

  const handleRefresh = async () => {
    try {
      const response = await fetch('http://localhost:8080/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) {
        message.error('Refresh gagal');
        return;
      }
      await fetchMe();
      message.success('Token berhasil diperbarui');
    } catch {
      message.error('Refresh error');
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <Title level={2}>Technical Test App</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Checkout API" bordered>
            <Form initialValues={initialCheckout} onFinish={handleCheckout} layout="vertical">
              <Form.Item name="item_id" label="Item ID" rules={[{ required: true }]}> 
                <Input />
              </Form.Item>
              <Form.Item name="item_price" label="Harga Barang" rules={[{ required: true }]}> 
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
              <Form.Item name="use_voucher" label="Gunakan Voucher" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item name="voucher_code" label="Voucher Code">
                <Input />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Hitung Checkout
                </Button>
              </Form.Item>
            </Form>
            {checkoutResult && (
              <div style={{ marginTop: 16 }}>
                <Text>Original Price: {checkoutResult.original_price}</Text>
                <br />
                <Text>Discount Amount: {checkoutResult.discount_amount}</Text>
                <br />
                <Text>Final Price: {checkoutResult.final_price}</Text>
                <br />
                <Text>Points Earned: {checkoutResult.points_earned}</Text>
                <br />
                <Text>Voucher Applied: {checkoutResult.voucher_applied ? 'Yes' : 'No'}</Text>
              </div>
            )}
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Auth API (OAuth Dummy + JWT Cookie)" bordered>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Input
                value={authUsername}
                onChange={(event) => setAuthUsername(event.target.value)}
                placeholder="Username"
              />
              <Space wrap>
                <Button type="primary" onClick={handleLogin}>
                  Login
                </Button>
                <Button onClick={fetchMe}>Cek Me</Button>
                <Button type="default" onClick={handleRefresh}>
                  Refresh Token
                </Button>
                <Button danger onClick={handleLogout}>
                  Logout
                </Button>
              </Space>
              <div>
                <Text strong>Status:</Text>{' '}
                {authState ? `${authState.username} (${authState.id})` : 'Belum login'}
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="List" bordered>
            <Space style={{ marginBottom: 16, width: '100%' }} direction="horizontal" align="center">
              <Input.Search
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Cari nama, email, alamat, telepon..."
                style={{ width: 360 }}
                allowClear
              />
              <Button type="primary" onClick={() => fetchRandomUsers(1, 10)}>
                + New Data
              </Button>
            </Space>
            <Table
              columns={columns}
              dataSource={filteredUsers}
              loading={loadingUsers}
              pagination={{ pageSize: 5 }}
              scroll={{ x: 'max-content' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="Manipulasi Array Dinamis" bordered>
            <Space direction="vertical">
              {arrayOutput.map((value) => (
                <Text key={value}>{value}</Text>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
