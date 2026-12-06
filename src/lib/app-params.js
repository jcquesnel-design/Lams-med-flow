import { getSessionToken } from '@/api/base44Client';

// Static (GitHub Pages) version: no Base44 app. The "token" is the local
// session kept in the browser by src/api/base44Client.js.
export const appParams = {
	appId: 'lams-static',
	token: getSessionToken(),
	functionsVersion: undefined,
	appBaseUrl: undefined,
};
