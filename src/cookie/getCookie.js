/**
 * 
 * @desc 根据name读取cookie
 * @param  {String} name 
 * @return {String}
 */
function getCookie(name) {
    var arr = document.cookie.split(';');
    for (var i = 0; i < arr.length; i++) {
        var separator = arr[i].indexOf('=');
        if (separator !== -1 && arr[i].slice(0, separator).trim() === name) {
            return decodeURIComponent(arr[i].slice(separator + 1));
        }
    }
    return '';
}

module.exports = getCookie