export class OverridesHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // CustomPing — полностью свой обработчик маршрута.
    async customPing(signal) {
        let _path_ = "/api/v1/overrides/ping";
        let _url_ = this.baseClient.resolveURL(_path_);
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
        return _responseData_.message;
    }
    // CustomEcho — кастомная запись HTTP-ответа через http-response.
    async customEcho(text, signal) {
        const _params_ = { text: text
        };
        let _path_ = "/api/v1/overrides/echo";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("text", _params_.text);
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
        return _responseData_.echo;
    }
}
//# sourceMappingURL=overrides-http.js.map