export const environment = {
  production: false,
  api: {
    approvalApi: 'https://leavemgmtapprovalapidevz5gcx.azurewebsites.net',
    leaveApi: 'https://leavemgmtleaveapidevz5gcx.azurewebsites.net',
  },
  azure: {
    clientId: '941beaf5-ad93-431c-986c-fc287e624870',
    tenantId: '37d49dc2-3de9-4be3-b4aa-26877d9f0342',
    authority: 'https://login.microsoftonline.com/37d49dc2-3de9-4be3-b4aa-26877d9f0342',
    redirectUri: "https://ambitious-bay-014f9bc00.7.azurestaticapps.net",
  },
  scopes: ['api://dc93bc13-21fe-4a77-ab64-036bff5de8d0/Leave.Access'],
};
