describe('Cookie API:', function () {
    describe('#getCookie()', function () {
        before(function () {
            outils.setCookie('test', 'getTestValue')
        })
        it(`outils.getCookie('test', 'getTestValue') should return true`, function () {
            assert(outils.getCookie('test') === 'getTestValue')
        })
        it(`outils.getCookie('empty', '') should return true`, function () {
            assert(outils.getCookie('empty') === '')
        })
        it('should keep padding and embedded equals signs in cookie values', function () {
            outils.setCookie('padded', 'asdasd==', 1)
            outils.setCookie('pair', 'a=b=c', 1)
            assert(outils.getCookie('padded') === 'asdasd==')
            assert(outils.getCookie('pair') === 'a=b=c')
        })
        it('should decode the full value after the first equals sign', function () {
            outils.setCookie('encoded', 'a%3Db==', 1)
            outils.setCookie('spaced', 'one two=three', 1)
            assert(outils.getCookie('encoded') === 'a=b==')
            assert(outils.getCookie('spaced') === 'one two=three')
        })
        after(function () {
            outils.removeCookie('test')
            outils.removeCookie('padded')
            outils.removeCookie('pair')
            outils.removeCookie('encoded')
            outils.removeCookie('spaced')
        })
    })

    describe('#removeCookie()', function () {
        before(function () {
            outils.setCookie('test', 'removeTestValue')
        })
        it(`outils.removeCookie('test') should return false`, function () {
            outils.removeCookie('test')
            assert.notEqual(outils.getCookie('test') === 'removeTestValue', true)
        })
    })

    describe('#setCookie()', function () {
        it(`outils.getCookie('test', 'setCookie') should return true`, function () {
            outils.setCookie('test', 'setCookie')
            assert(outils.getCookie('test') === 'setCookie')
        })
        after(function () {
            outils.removeCookie('test')
        })
    })
})