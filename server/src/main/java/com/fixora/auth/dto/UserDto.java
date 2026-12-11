package com.fixora.auth.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserDto {

    private String id;
    private String name;
    private String email;
    private String role; // 'citizen', 'local', 'admin'
    private String phone;
    private String ward;
    private String mandal;
    private String district;
    private String city;
    private String status;
    private String avatar;
    private String department;
    private String deptCode;
    private String designation;
    private Boolean isGuest;

    private Map<String, Object> stats;
    private List<Map<String, Object>> badges;
}
