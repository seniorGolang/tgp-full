package rest

import (
	"context"
	"strconv"
	"strings"

	"demo/contracts/dto"
	"demo/pkg/errs"
	"demo/pkg/token"
)

func (svc *Service) QueryScalars(_ctx context.Context, count *int, ratio *float64, enabled *bool) (out string, err error) {

	parts := make([]string, 0, 3)
	if count != nil {
		parts = append(parts, "count="+strconv.Itoa(*count))
	}
	if ratio != nil {
		parts = append(parts, "ratio="+strconv.FormatFloat(*ratio, 'f', -1, 64))
	}
	if enabled != nil {
		parts = append(parts, "enabled="+strconv.FormatBool(*enabled))
	}
	out = strings.Join(parts, ";")
	return out, nil
}

func (svc *Service) QuerySlice(_ctx context.Context, ids []int64, codes []token.Code) (out string, err error) {

	idParts := make([]string, 0, len(ids))
	for _, id := range ids {
		idParts = append(idParts, strconv.FormatInt(id, 10))
	}
	codeParts := make([]string, 0, len(codes))
	for _, code := range codes {
		codeParts = append(codeParts, code.String())
	}
	out = "ids=" + strings.Join(idParts, ",") + ";codes=" + strings.Join(codeParts, ",")
	return out, nil
}

func (svc *Service) QueryRequiredMix(_ctx context.Context, id string, q string, limit *int) (value string, err error) {

	value = id + ":" + q
	if limit != nil {
		value += ":" + strconv.Itoa(*limit)
	}
	return value, nil
}

func (svc *Service) ReturnsErrorData(_ctx context.Context, id string) (err error) {

	return errs.NotFound.WithData(map[string]string{"id": id})
}

func (svc *Service) Combined(_ctx context.Context, token string, session string, q string) (value string, err error) {

	value = "token=" + token + ";session=" + session + ";q=" + q
	return value, nil
}

func (svc *Service) CombinedBody(_ctx context.Context, token string, session string, q string, body dto.Item) (ok bool, err error) {

	return token != "" && session != "" && q != "" && body.ID != "", nil
}
