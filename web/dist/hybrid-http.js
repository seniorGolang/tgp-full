export class HybridHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // HttpEcho — явный HTTP-метод на том же интерфейсе.
    async httpEcho(msg, signal) {
        const _params_ = { msg: msg
        };
        let _path_ = "/api/v1/hybrid/echo";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("msg", _params_.msg);
        if (_query_.toString() !== "") {
            _url_ = _url_ + "?" + _query_.toString();
        }
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _response_ = await fetch(_url_, { method: "GET",
            headers: _headers_,
            signal: signal
        });
        if (_response_.status != 200) {
            const _errorBody_ = await _response_.text();
            const _contentType_ = _response_.headers.get("content-type") ?? "";
            throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
        }
        let _responseData_ = await _response_.json();
        return _responseData_.out;
    }
}
//# sourceMappingURL=hybrid-http.js.map