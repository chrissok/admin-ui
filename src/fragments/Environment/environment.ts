const isProdEnvName = (baseUrl: string | undefined) => {
  return baseUrl === 'smartwyre';
};

export const env = {
  envName: isProdEnvName(process.env.NEXT_PUBLIC_BASE_URL?.split('.')[1])
    ? ''
    : process.env.NEXT_PUBLIC_BASE_URL?.split('.')[1],
};
