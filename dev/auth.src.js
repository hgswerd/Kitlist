import { signup, login, logout, getUser, oauthLogin, handleAuthCallback, requestPasswordRecovery, updateUser, getSettings, refreshSession } from "@netlify/identity";
window.LGAuth = { signup, login, logout, getUser, oauthLogin, handleAuthCallback, requestPasswordRecovery, updateUser, getSettings, refreshSession };
