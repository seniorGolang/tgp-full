package rest

import (
	"bytes"
	"context"
	"io"
	"strings"

	"demo/pkg/errs"

	"demo/contracts/dto"
)

const (
	e2ePathID        = "e2e-path-id"
	e2eQueryVal      = "e2e-query"
	e2eHeaderVal     = "e2e-header-val"
	e2eCookieVal     = "e2e-cookie-val"
	e2eUploadID      = "e2e-upload-1"
	e2eUploadMultiID = "e2e-upload-multi-1"
	e2eDownloadBody  = "e2e-download-body"
	e2ePipePrefix    = "e2e-pipe:"
	e2eDownloadPart1 = "e2e-part1"
	e2eDownloadPart2 = "e2e-part2"
)

func (svc *Service) GetByPath(_ctx context.Context, id string) (item *dto.Item, err error) {

	return &dto.Item{ID: id, Name: "by-path-" + id}, nil
}

func (svc *Service) GetByQuery(_ctx context.Context, q string) (items []dto.Item, err error) {

	return []dto.Item{{ID: "1", Name: q}}, nil
}

func (svc *Service) PostBody(_ctx context.Context, body dto.Item) (item *dto.Item, err error) {

	return &dto.Item{ID: body.ID, Name: body.Name}, nil
}

func (svc *Service) Put(_ctx context.Context, id string, body dto.Item) (item *dto.Item, err error) {

	return &dto.Item{ID: id, Name: body.Name}, nil
}

func (svc *Service) Patch(_ctx context.Context, id string, body dto.Item) (item *dto.Item, err error) {

	return &dto.Item{ID: id, Name: body.Name}, nil
}

func (svc *Service) Delete(_ctx context.Context, _id string) (err error) {

	return nil
}

func (svc *Service) GetWithHeader(_ctx context.Context, xCustom string) (value string, err error) {

	return xCustom, nil
}

func (svc *Service) GetWithCookie(_ctx context.Context, session string) (value string, err error) {

	return session, nil
}

func (svc *Service) Upload(_ctx context.Context, file io.Reader) (result string, err error) {

	var buf strings.Builder
	_, err = io.Copy(&buf, file)
	if err != nil {
		return "", err
	}
	return "uploaded:" + buf.String(), nil
}

func (svc *Service) Download(_ctx context.Context) (file io.ReadCloser, err error) {

	return io.NopCloser(strings.NewReader(e2eDownloadBody)), nil
}

func (svc *Service) Pipe(_ctx context.Context, in io.Reader) (out io.ReadCloser, err error) {

	var buf bytes.Buffer
	if _, err = io.Copy(&buf, in); err != nil {
		return nil, err
	}
	return io.NopCloser(bytes.NewReader(append([]byte(e2ePipePrefix), buf.Bytes()...))), nil
}

func (svc *Service) MultipartUpload(_ctx context.Context, file io.Reader) (id string, err error) {

	_, _ = io.Copy(io.Discard, file)
	return e2eUploadID, nil
}

func (svc *Service) MultipartUploadMulti(_ctx context.Context, partA io.Reader, partB io.Reader) (id string, err error) {

	_, _ = io.Copy(io.Discard, partA)
	_, _ = io.Copy(io.Discard, partB)
	return e2eUploadMultiID, nil
}

func (svc *Service) DownloadMultipart(_ctx context.Context) (part1 io.ReadCloser, part2 io.ReadCloser, err error) {

	return io.NopCloser(strings.NewReader(e2eDownloadPart1)),
		io.NopCloser(strings.NewReader(e2eDownloadPart2)),
		nil
}

func (svc *Service) PostWithSuccess(_ctx context.Context, body dto.Item) (item *dto.Item, err error) {

	return &dto.Item{ID: body.ID, Name: body.Name}, nil
}

func (svc *Service) ReturnsError(_ctx context.Context) (err error) {

	return errs.NotFound
}

func (svc *Service) OptionsProbe(_ctx context.Context) (err error) {

	return nil
}

func (svc *Service) XmlRoundTrip(_ctx context.Context, payload string) (out string, err error) {

	return "<echo>" + payload + "</echo>", nil
}
