package shop.devictoria.api.kakao;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class KakaoLoginRequest {
    private String authorizationCode;
    private String accessToken;
    private String email;
    private String nickname;
    // 추가 필드가 필요하면 여기에 추가
}

