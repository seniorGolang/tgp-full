export class ShapesHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // PostEntity — HTTP body с dto.Entity (swagger + HTTP client).
    async postEntity(body, signal) {
        const _params_ = { body: body
        };
        let _path_ = "/api/v1/shapes/entity";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { body: _params_.body
        };
        const _body_ = JSON.stringify(_bodyObj_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/json");
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _response_ = await fetch(_url_, { method: "POST",
            headers: _headers_,
            body: _body_,
            signal: signal
        });
        if (_response_.status != 200) {
            const _errorBody_ = await _response_.text();
            const _contentType_ = _response_.headers.get("content-type") ?? "";
            throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
        }
        let _responseData_ = await _response_.json();
        return _responseData_.result;
    }
}
//# sourceMappingURL=shapes-http.js.map