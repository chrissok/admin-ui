import React from 'react';
import classes from '../OrganizationsTable/OrganizationsTableComponent.module.scss';
import Tag from 'antd/lib/tag';
import { UserStatusEnum } from '@/fragments/Users/UserStatusEnum';
import Table from '@smartwyre/components/lib/Table';

const data = [
  { name: 'John Doe', status: 'ACTIVE', email: 'test@bayer.com', jobTitle: 'Developer' },
  { name: 'test', status: 'ACTIVE', email: 'bayer@bayer.com', jobTitle: 'Developer' },
  { name: 'test', status: 'ACTIVE', email: 'bayer@bayer.com', jobTitle: 'Developer' },
  { name: 'test', status: 'PENDING', email: 'bayer@bayer.com', jobTitle: 'Developer' },
  { name: 'test', status: 'RED', email: 'bayer@bayer.com', jobTitle: 'Developer' },
  { name: 'test', status: 'ACTIVE', email: 'bayer@bayer.com', jobTitle: 'Developer' },
];

type User = { name: string; status: 'ACTIVE' | 'RED' | 'PENDING'; email: string; jobTitle: string };

export default function OrganizationUsers() {
  return (
    <div className={classes.tableWrapper}>
      <Table dataSource={data} size="middle" searchParams="" styleType="SECONDARY">
        <Table.Column<User> title="Name" key="name" render={(_, item) => item.name} />
        <Table.Column<User>
          title="Status"
          key="status"
          render={(_, item) => <Tag color={UserStatusEnum[item.status]}>{item.status}</Tag>}
        />
        <Table.Column<User> title="Email Address" key="email" render={(_, item) => item.email} />
        <Table.Column<User>
          title="Job Title"
          key="jobTitle"
          render={(_, item) => item.jobTitle}
          className={Table.Classes.large}
        />
      </Table>
    </div>
  );
}
