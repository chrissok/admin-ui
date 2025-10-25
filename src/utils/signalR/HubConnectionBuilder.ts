import * as signalR from '@microsoft/signalr';

import { HubConnectionProps } from '@smartwyre/hooks/lib/signalR/fragments/HubConnection';

export function createHubConnection(props: HubConnectionProps): signalR.HubConnection {
  return new signalR.HubConnectionBuilder()
    .withUrl(props.url, {
      withCredentials: false,
      accessTokenFactory: props.accessTokenFactory,
    })
    .configureLogging(signalR.LogLevel.Warning)
    .withAutomaticReconnect()
    .build();
}
