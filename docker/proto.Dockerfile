FROM bufbuild/buf:1.76.0 AS buf

FROM golang:1.27.5
COPY --from=buf /usr/local/bin/buf /usr/local/bin/
RUN go install google.golang.org/protobuf/cmd/protoc-gen-go@v1.36.12 \
 && go install github.com/go-kratos/kratos/cmd/protoc-gen-go-http/v3@v3.0.0-20260626125723-668db92c2c00 \
 && go install github.com/go-kratos/protoc-gen-typescript-http@v0.0.0-20260526061946-7cb5d90103c2
WORKDIR /src/api
ENTRYPOINT ["buf"]
CMD ["generate"]
