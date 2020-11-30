class JwtReqBody {

    getReqBody() {
        return 'grant_type=' + envConfig.url.auth0 +
            '&realm=' + envConfig.token.realm +
            '&client_id=' + envConfig.token.clientId +
            '&audience=' + envConfig.url.baseUrl +
            '&username=' + envConfig.users.superClinician.username +
            '&password=' + envConfig.users.superClinician.password +
            '&scope=';
    }
}

export const jwtReqBody = new JwtReqBody();
