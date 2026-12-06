import ipaddress
import socket
from urllib.parse import urlparse
import httpx


class DownloadError(Exception):
    pass


def _assert_safe_https_url(url: str) -> None:
    parsed = urlparse(url)
    if parsed.scheme.lower() != "https":
        raise DownloadError("Chỉ hỗ trợ tải tài liệu qua giao thức HTTPS.")

    hostname = parsed.hostname
    if not hostname:
        raise DownloadError("URL tài liệu không hợp lệ.")

    lowered = hostname.lower()
    if lowered in {"localhost", "127.0.0.1", "::1"} or lowered.endswith(".local"):
        raise DownloadError("Không cho phép tải từ địa chỉ nội bộ.")

    try:
        addr_infos = socket.getaddrinfo(hostname, None)
    except socket.gaierror as exc:
        raise DownloadError(f"Không phân giải được tên miền: {hostname}") from exc

    for info in addr_infos:
        ip_str = info[4][0]
        try:
            ip_obj = ipaddress.ip_address(ip_str)
        except ValueError:
            continue
        if (
            ip_obj.is_private
            or ip_obj.is_loopback
            or ip_obj.is_link_local
            or ip_obj.is_reserved
            or ip_obj.is_multicast
        ):
            raise DownloadError("Không cho phép tải từ dải IP nội bộ.")


async def download_pdf(
    url: str,
    max_bytes: int = 12 * 1024 * 1024,
    timeout_seconds: float = 30.0,
) -> bytes:
    _assert_safe_https_url(url)

    chunks: list[bytes] = []
    total = 0

    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(timeout_seconds),
            follow_redirects=True,
        ) as client:
            async with client.stream("GET", url) as resp:
                resp.raise_for_status()
                async for chunk in resp.aiter_bytes(chunk_size=65536):
                    total += len(chunk)
                    if total > max_bytes:
                        raise DownloadError("Kích thước tệp PDF vượt quá giới hạn cho phép.")
                    chunks.append(chunk)
    except DownloadError:
        raise
    except Exception as exc:
        raise DownloadError(f"Tải tệp PDF thất bại: {exc}") from exc

    data = b"".join(chunks)
    if not data.startswith(b"%PDF"):
        raise DownloadError("Tệp tải về không phải định dạng PDF hợp lệ.")
    return data
