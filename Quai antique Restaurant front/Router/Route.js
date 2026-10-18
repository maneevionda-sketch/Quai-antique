// Ce fichier définit la classe Route
export default class Route {
    constructor(url, title, pathHtml, pathJs = "", authorize = []) {
        this.url = url;
        this.title = title;
        this.pathHtml = pathHtml;
        this.pathJs = pathJs;
        this.authorize = authorize;
    }
}
