import { HubConnection, HubConnectionState } from '@microsoft/signalr';

import { Hub } from '@smartwyre/hooks/lib/signalR/fragments/Hub';
import { HubConnectionProps } from '@smartwyre/hooks/lib/signalR/fragments/HubConnection';

import { createHubConnection } from './HubConnectionBuilder';

export default class AdminHubConnection implements Hub {
  private connection: HubConnection;

  constructor(props: HubConnectionProps) {
    this.connection = createHubConnection(props);
  }

  public joinGroup(groupId: number): void {
    this.connection.send('JoinGroup', groupId);
  }

  public async start(): Promise<void> {
    return this.connection.start();
  }

  public async stop(): Promise<void> {
    return this.connection.stop();
  }

  public createOrganizationSummary(handler: () => void): void {
    this.connection.on('CreateOrganizationSummary', handler);
  }

  public createOrganizationSummaryFailed(handler: () => void): void {
    this.connection.on('CreateOrganizationSummaryFailed', handler)
  }

  public state(): HubConnectionState {
    return this.connection.state;
  }
}
