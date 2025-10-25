import React from 'react';
import Link from 'next/link';
import BackwardOutlined from '@ant-design/icons/BackwardOutlined';
import classes from './page.module.scss';
import OrganizationTabs from '@/components/Organizations/components/Tabs/OrganizationTabs';

const Organization = ({ params }: { params: { id: string } }) => {
  return (
    <div className={classes.wrap}>
      <Link href="/organizations">
        <BackwardOutlined className={classes.back} />
        <span className={classes.back}>Back to Organizations</span>
      </Link>
      <OrganizationTabs id={Number(params.id)} />
    </div>
  );
};

export default Organization;
