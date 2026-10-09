export default class Route {
    constructor(url, titre, pathHtml, pathJS = "", authorize = []) {
        this.url = url;
        this.titre = titre;
        this.pathHtml = pathHtml;
        this.pathJS = pathJS;
        this.authorize = authorize;
    }
}
