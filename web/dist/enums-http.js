export class EnumsHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // EchoPayload — DTO с Role/Priority, *Role и []Role.
    async echoPayload(body, signal) {
        const _params_ = { body: body
        };
        let _path_ = "/api/v1/enums/payload";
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
        return _responseData_.out;
    }
    // EchoRole — arg и result именованного string enum.
    async echoRole(role, signal) {
        const _params_ = { role: role
        };
        let _path_ = "/api/v1/enums/role";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { role: _params_.role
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
        return _responseData_.out;
    }
    // EchoBare — голый string + sub-annotation enums (без named type).
    async echoBare(kind, signal) {
        const _params_ = { kind: kind
        };
        let _path_ = "/api/v1/enums/bare";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { kind: _params_.kind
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
        return _responseData_.out;
    }
}
//# sourceMappingURL=enums-http.js.map