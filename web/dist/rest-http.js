import { sanitizeCookieValue } from './form';
import { XMLBuilder, XMLParser } from 'fast-xml-parser';
export class RESTHTTPClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    // GetByPath — GET с параметром пути (:id).
    async getByPath(id, signal) {
        const _params_ = { id: id
        };
        let _path_ = "/api/v1/item/:id";
        _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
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
        return _responseData_?.item ?? null;
    }
    // GetByQuery — GET с query-параметром.
    async getByQuery(q, signal) {
        const _params_ = { q: q
        };
        let _path_ = "/api/v1/REST/getByQuery";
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
        return _responseData_.items;
    }
    // PostBody — POST с JSON body.
    async postBody(body, signal) {
        const _params_ = { body: body
        };
        let _path_ = "/api/v1/item";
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
        return _responseData_?.item ?? null;
    }
    // Put — PUT с path и body.
    async put(id, body, signal) {
        const _params_ = { id: id,
            body: body
        };
        let _path_ = "/api/v1/item/:id";
        _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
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
        const _response_ = await fetch(_url_, { method: "PUT",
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
        return _responseData_?.item ?? null;
    }
    // Patch — PATCH с path и body.
    async patch(id, body, signal) {
        const _params_ = { id: id,
            body: body
        };
        let _path_ = "/api/v1/REST/patch";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("id", _params_.id);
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
        const _response_ = await fetch(_url_, { method: "PATCH",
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
        return _responseData_?.item ?? null;
    }
    // Delete — DELETE с path.
    async delete(id, signal) {
        const _params_ = { id: id
        };
        let _path_ = "/api/v1/item/:id";
        _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _response_ = await fetch(_url_, { method: "DELETE",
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
    // GetWithHeader — GET, аргумент из заголовка (explicit).
    async getWithHeader(xCustom, signal) {
        const _params_ = { xCustom: xCustom
        };
        let _path_ = "/api/v1/with-header";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        _headers_.set("X-Custom", _params_.xCustom);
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
    // GetWithCookie — GET, аргумент из cookie (explicit).
    async getWithCookie(session, signal) {
        const _params_ = { session: session
        };
        let _path_ = "/api/v1/with-cookie";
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
        return _responseData_.value;
    }
    // Upload — один io.Reader: тело запроса одним потоком (не multipart).
    async upload(file, signal) {
        const _params_ = { file: file
        };
        let _path_ = "/api/v1/stream/upload";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _body_ = _params_.file;
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/octet-stream");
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
    // Download — один io.ReadCloser: тело ответа одним потоком (не multipart).
    async download(signal) {
        let _path_ = "/api/v1/stream/download";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/octet-stream");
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
        const _bodyData_ = await _response_.blob();
        return _bodyData_;
    }
    // Pipe — in io.Reader, out io.ReadCloser: поток через (request body → response body).
    async pipe(input, signal) {
        const _params_ = { input: input
        };
        let _path_ = "/api/v1/stream/pipe";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _body_ = _params_.input;
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/octet-stream");
        _headers_.set("Accept", "application/octet-stream");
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
        const _bodyData_ = await _response_.blob();
        return _bodyData_;
    }
    // MultipartUpload — один io.Reader + http-multipart (одна часть multipart).
    async multipartUpload(file, signal) {
        const _params_ = { file: file
        };
        let _path_ = "/api/v1/upload";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _body_ = new FormData();
        _body_.append("file", _params_.file);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _multipartReq_ = new Request(_url_, { method: "POST",
            body: _body_
        });
        _headers_.set("Content-Type", _multipartReq_.headers.get("Content-Type"));
        const _response_ = await fetch(_url_, { method: "POST",
            headers: _headers_,
            body: _multipartReq_.body,
            duplex: "half",
            signal: signal
        });
        if (_response_.status != 200) {
            const _errorBody_ = await _response_.text();
            const _contentType_ = _response_.headers.get("content-type") ?? "";
            throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
        }
        let _responseData_ = await _response_.json();
        return _responseData_.id;
    }
    // MultipartUploadMulti — несколько io.Reader → multipart (несколько частей).
    async multipartUploadMulti(partA, partB, signal) {
        const _params_ = { partA: partA,
            partB: partB
        };
        let _path_ = "/api/v1/upload-multi";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _body_ = new FormData();
        _body_.append("partA", _params_.partA);
        _body_.append("partB", _params_.partB);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _multipartReq_ = new Request(_url_, { method: "POST",
            body: _body_
        });
        _headers_.set("Content-Type", _multipartReq_.headers.get("Content-Type"));
        const _response_ = await fetch(_url_, { method: "POST",
            headers: _headers_,
            body: _multipartReq_.body,
            duplex: "half",
            signal: signal
        });
        if (_response_.status != 200) {
            const _errorBody_ = await _response_.text();
            const _contentType_ = _response_.headers.get("content-type") ?? "";
            throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
        }
        let _responseData_ = await _response_.json();
        return _responseData_.id;
    }
    // DownloadMultipart — несколько io.ReadCloser → multipart ответ.
    async downloadMultipart(signal) {
        let _path_ = "/api/v1/download-multi";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "multipart/form-data");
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
        const _formData_ = await _response_.formData();
        return { part1: _formData_.get("part1"),
            part2: _formData_.get("part2")
        };
    }
    // PostWithSuccess — кастомный код успеха http-success=201.
    async postWithSuccess(body, signal) {
        const _params_ = { body: body
        };
        let _path_ = "/api/v1/created";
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
        if (_response_.status != 201) {
            const _errorBody_ = await _response_.text();
            const _contentType_ = _response_.headers.get("content-type") ?? "";
            throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
        }
        let _responseData_ = await _response_.json();
        return _responseData_?.item ?? null;
    }
    // ReturnsError — возвращает errs.NotFound (проверка маппинга ошибок).
    async returnsError(signal) {
        let _path_ = "/api/v1/error";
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
    // ReturnsErrorData — ошибка с data (trKey/data passthrough в HTTP-ответе).
    async returnsErrorData(id, signal) {
        const _params_ = { id: id
        };
        let _path_ = "/api/v1/error-data";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("id", _params_.id);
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
        return;
    }
    // QueryScalars — указательные не-строковые скаляры в query (deref внутри fmt.Sprint).
    async queryScalars(count, ratio, enabled, signal) {
        const _params_ = { count: count,
            ratio: ratio,
            enabled: enabled
        };
        let _path_ = "/api/v1/query/scalars";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        if (_params_.count !== undefined) {
            _query_.set("count", String(_params_.count));
        }
        if (_params_.enabled !== undefined) {
            _query_.set("enabled", String(_params_.enabled));
        }
        if (_params_.ratio !== undefined) {
            _query_.set("ratio", String(_params_.ratio));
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
        return _responseData_.out;
    }
    // QuerySlice — CSV-слайсы в query, включая внешний именованный тип элемента.
    async querySlice(ids, codes, signal) {
        const _params_ = { ids: ids,
            codes: codes
        };
        let _path_ = "/api/v1/query/slice";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        _query_.set("codes", _params_.codes.join(","));
        _query_.set("ids", _params_.ids.map(String).join(","));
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
    // QueryRequiredMix — path-параметр в середине пути + required и optional query.
    async queryRequiredMix(id, q, limit, signal) {
        const _params_ = { id: id,
            q: q,
            limit: limit
        };
        let _path_ = "/api/v1/item/:id/details";
        _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
        let _url_ = this.baseClient.resolveURL(_path_);
        const _query_ = new URLSearchParams();
        if (_params_.limit !== undefined) {
            _query_.set("lim", String(_params_.limit));
        }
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
    // OptionsProbe — OPTIONS для проверки http-method.
    async optionsProbe(signal) {
        let _path_ = "/api/v1/item/options";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Accept", "application/json");
        for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
            _headers_.set(_key_, _value_);
        }
        ;
        const _response_ = await fetch(_url_, { method: "OPTIONS",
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
    // XmlRoundTrip — XML request/response content types.
    async xmlRoundTrip(payload, signal) {
        const _params_ = { payload: payload
        };
        let _path_ = "/api/v1/xml/echo";
        let _url_ = this.baseClient.resolveURL(_path_);
        const _bodyObj_ = { payload: _params_.payload
        };
        const _body_ = new XMLBuilder().build({ requestRESTXmlRoundTrip: _bodyObj_
        });
        const _clientHeaders_ = await this.baseClient.getHeaders();
        const _headers_ = new Headers();
        _headers_.set("Content-Type", "application/xml");
        _headers_.set("Accept", "application/xml");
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
        const _parsed_ = new XMLParser().parse(_text_);
        const _rootKeys_ = Object.keys(_parsed_);
        let _responseData_ = (_rootKeys_.length === 1 ? _parsed_[_rootKeys_[0]] : _parsed_);
        return _responseData_.out;
    }
}
//# sourceMappingURL=rest-http.js.map