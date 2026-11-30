import { sanitizeCookieValue } from './form';
export class ModesHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // BodyHeader — header в режиме body (overlay в JSON body, режим по умолчанию).
    async bodyHeader(token, body, signal) {
        const _params_ = { token: token,
            body: body
        };
        let _path_ = "/api/v1/modes/body-header";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { token: _params_.token,
            body: _params_.body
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
        return _responseData_.ok;
    }
    // ExplicitHeader — header в режиме explicit.
    async explicitHeader(token, signal) {
        const _params_ = { token: token
        };
        let _path_ = "/api/v1/modes/explicit-header";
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
        return _responseData_.ok;
    }
    // ImplicitHeader — header в режиме implicit (скрыт от клиентского exchange).
    async implicitHeader(signal) {
        let _path_ = "/api/v1/modes/implicit-header";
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
        return _responseData_.value;
    }
    // ExplicitCookie — cookie в режиме explicit.
    async explicitCookie(session, signal) {
        const _params_ = { session: session
        };
        let _path_ = "/api/v1/modes/explicit-cookie";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _cookieParts_ = [];
        _cookieParts_.push("SessionRef=" + sanitizeCookieValue(_params_.session));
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
    // ImplicitCookie — cookie в режиме implicit.
    async implicitCookie(signal) {
        let _path_ = "/api/v1/modes/implicit-cookie";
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
        return _responseData_.ok;
    }
    // BodyCookie — cookie в режиме body (overlay в JSON body).
    async bodyCookie(ref, body, signal) {
        const _params_ = { ref: ref,
            body: body
        };
        let _path_ = "/api/v1/modes/body-cookie";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { ref: _params_.ref,
            body: _params_.body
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
        return _responseData_.ok;
    }
    // ExplicitArgs — query в режиме explicit.
    async explicitArgs(q, signal) {
        const _params_ = { q: q
        };
        let _path_ = "/api/v1/modes/explicit-query";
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
    // ImplicitArgs — query в режиме implicit.
    async implicitArgs(signal) {
        let _path_ = "/api/v1/modes/implicit-query";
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
        return _responseData_.value;
    }
    // BodyArgs — query/arg в режиме body (overlay).
    async bodyArgs(q, body, signal) {
        const _params_ = { q: q,
            body: body
        };
        let _path_ = "/api/v1/modes/body-query";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("q", _params_.q);
        if (_query_.toString() !== "") {
            _url_ = _url_ + "?" + _query_.toString();
        }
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
        return _responseData_.ok;
    }
    // Combined — header, cookie и query в одном методе (все explicit).
    async combined(token, session, q, signal) {
        const _params_ = { token: token,
            session: session,
            q: q
        };
        let _path_ = "/api/v1/modes/combined";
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
        _headers_.set("X-Token", _params_.token);
        const _cookieParts_ = [];
        _cookieParts_.push("SessionRef=" + sanitizeCookieValue(_params_.session));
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
        return _responseData_.value;
    }
    // CombinedBody — header, cookie и query в body-режиме поверх JSON body.
    async combinedBody(token, session, q, body, signal) {
        const _params_ = { token: token,
            session: session,
            q: q,
            body: body
        };
        let _path_ = "/api/v1/modes/combined-body";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("q", _params_.q);
        if (_query_.toString() !== "") {
            _url_ = _url_ + "?" + _query_.toString();
        }
        const _bodyObj_ = { token: _params_.token,
            session: _params_.session,
            body: _params_.body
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
        return _responseData_.ok;
    }
}
//# sourceMappingURL=modes-http.js.map