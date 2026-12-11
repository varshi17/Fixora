package com.fixora.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProfileUpdateRequest {

    private String name;
    private String phone;
    private String ward;
    private String mandal;
    private String district;
    private String address;
    private String avatar;
    private String designation;
}
