class Navigation {

    navigate(pageToNavigate) {
        pageToNavigate = pageToNavigate.toLowerCase();
        switch (pageToNavigate) {

            case 'activation':
                browser.url(envConfig.url.sendEntry + envConfig.url.activation);
                break;

            case 'login':
                browser.url(envConfig.url.baseUrl);
                break;

            case 'admin':
                browser.url(envConfig.url.admin);
                break;

            case 'send_patients':
                browser.url(envConfig.url.sendPatients);
                break;

            case 'send_bookmarks':
                browser.url(envConfig.url.sendBookmarks);
                break;

            case 'send_wardlist':
                browser.url(envConfig.url.sendWardList);
                break;

            case 'locations':
                browser.url(envConfig.url.locations);
                break;

            case 'send_entry':
                browser.url(envConfig.url.sendEntry);
                break;

            default:
                browser.url(envConfig.url.activation);
                logger.info('==== Please define the page to navigate !!!! ====');
                break;
        }
        browser.refresh();
    }
}

export const navigation = new Navigation();
