import { parseFormValue, parseCSVFormValue, sanitizeCookieValue } from './form';
export class MatrixHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // HeaderRequired — explicit header и dot-notation required.
    async headerRequired(token, signal) {
        const _params_ = { token: token
        };
        let _path_ = "/api/v1/annotations/header-required";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        _headers_.set("X-Auth-Token", _params_.token);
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
        return _responseData_.ok;
    }
    // CookieRequired — explicit cookie и dot-notation required.
    async cookieRequired(session, signal) {
        const _params_ = { session: session
        };
        let _path_ = "/api/v1/annotations/cookie-required";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _cookieParts_ = [];
        _cookieParts_.push("SessionId=" + sanitizeCookieValue(_params_.session));
        _headers_.set("Cookie", _cookieParts_.join("; "));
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
        return _responseData_.ok;
    }
    // QueryOptional — необязательный query-параметр (pointer).
    async queryOptional(filter, signal) {
        const _params_ = { filter: filter
        };
        let _path_ = "/api/v1/annotations/query-optional";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        if (_params_.filter !== undefined) {
            _query_.set("filter", _params_.filter);
        }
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
        return _responseData_.value;
    }
    // QueryRequired — обязательный query-параметр (value type).
    async queryRequired(q, signal) {
        const _params_ = { q: q
        };
        let _path_ = "/api/v1/annotations/query-required";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("q", _params_.q);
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
        return _responseData_.value;
    }
    // FormBody — application/x-www-form-urlencoded и form: тег.
    async formBody(name, optionalNote, signal) {
        const _params_ = { name: name,
            optionalNote: optionalNote
        };
        let _path_ = "/api/v1/annotations/form";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyParams_ = new URLSearchParams();
        if (_params_.name !== undefined) {
            _bodyParams_.append("displayName", _params_.name);
        }
        if (_params_.optionalNote !== undefined) {
            _bodyParams_.append("note", _params_.optionalNote);
        }
        const _body_ = _bodyParams_.toString();
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/x-www-form-urlencoded");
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
        return _responseData_.displayName;
    }
    // FormRoundTrip — form request и form response.
    async formRoundTrip(name, note, signal) {
        const _params_ = { name: name,
            note: note
        };
        let _path_ = "/api/v1/annotations/form-roundtrip";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyParams_ = new URLSearchParams();
        if (_params_.name !== undefined) {
            _bodyParams_.append("displayName", _params_.name);
        }
        if (_params_.note !== undefined) {
            _bodyParams_.append("note", _params_.note);
        }
        const _body_ = _bodyParams_.toString();
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/x-www-form-urlencoded");
        _headers_.set("Accept", "application/x-www-form-urlencoded");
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
        const _text_ = await _response_.text();
        const _formParams_ = new URLSearchParams(_text_);
        let _responseData_ = { displayName: parseFormValue(_formParams_.get("displayName"), "string")
        };
        return _responseData_.displayName;
    }
    // PostAnnotated — JSON body с аннотированным DTO.
    async postAnnotated(body, signal) {
        const _params_ = { body: body
        };
        let _path_ = "/api/v1/annotations/dto";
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
    // InlineStructResult — json:inline для результата-структуры.
    async inlineStructResult(signal) {
        let _path_ = "/api/v1/annotations/inline-struct";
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
        return _responseData_;
    }
    // DeprecatedOp — устаревшая операция.
    async deprecatedOp(signal) {
        let _path_ = "/api/v1/annotations/deprecated";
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
        return;
    }
    // ArgDesc — dot-notation desc на аргументе.
    async argDesc(token, signal) {
        const _params_ = { token: token
        };
        let _path_ = "/api/v1/annotations/arg-desc";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        _headers_.set("X-Token", _params_.token);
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
    // MethodSwaggerTags — переопределение swaggerTags на уровне метода.
    async methodSwaggerTags(signal) {
        let _path_ = "/api/v1/annotations/method-tags";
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
        return _responseData_.tag;
    }
    // InlineStatus — enableInlineSingle для HTTP-ответа.
    async inlineStatus(signal) {
        let _path_ = "/api/v1/annotations/inline-status";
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
        return _responseData_;
    }
    // ResultHeader — результат метода маппится в response header.
    async resultHeader(signal) {
        let _path_ = "/api/v1/annotations/result-header";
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
        const mergedResult = {};
        mergedResult.correlationId = _responseData_?.correlationId;
        mergedResult.correlationId = parseFormValue(_response_.headers.get("X-Correlation-Id"), "string");
        _responseData_ = mergedResult;
        return _responseData_.correlationId;
    }
    // ResultIDsHeader — CSV список в response header (client-ts parseCSVFormValue).
    async resultIDsHeader(signal) {
        let _path_ = "/api/v1/annotations/result-ids-header";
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
        const mergedResult = {};
        mergedResult.ids = _responseData_?.ids;
        mergedResult.ids = parseCSVFormValue(_response_.headers.get("X-Item-Ids"), "number");
        _responseData_ = mergedResult;
        return _responseData_.ids;
    }
    // ParseHeader — header со строгим token.Parse.
    async parseHeader(code, signal) {
        const _params_ = { code: code
        };
        let _path_ = "/api/v1/annotations/parse-header";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        _headers_.set("X-Parse-Code", _params_.code);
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
        return _responseData_.value;
    }
}
//# sourceMappingURL=matrix-http.js.map