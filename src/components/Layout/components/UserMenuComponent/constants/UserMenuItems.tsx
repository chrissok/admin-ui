import { MenuProps } from 'antd/lib/menu';

import { LogoutButtonComponent } from '@/components/Layout/components/LogoutButtonComponent/LogoutButtonComponent';

const items: MenuProps['items'] = [
  {
    label: <LogoutButtonComponent />,
    key: '0',
  },
];

export default items;
