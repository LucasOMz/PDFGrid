{ config, lib, pkgs, ... }:

let
  cfg = config.services.pdfgrid;
in
{
  options.services.pdfgrid = {
    enable = lib.mkEnableOption "PDFGrid - Professional PDF Tools";

    package = lib.mkOption {
      type = lib.types.package;
      default = pkgs.pdfgrid;
      defaultText = lib.literalExpression "pkgs.pdfgrid";
      description = "The PDFGrid package to use.";
    };

    port = lib.mkOption {
      type = lib.types.port;
      default = 3000;
      description = "Port to listen on.";
    };

    openFirewall = lib.mkOption {
      type = lib.types.bool;
      default = false;
      description = "Whether to open the firewall port.";
    };
  };

  config = lib.mkIf cfg.enable {
    nixpkgs.overlays = [
      (final: prev: {
        pdfgrid = final.callPackage ./package.nix { };
      })
    ];

    systemd.services.pdfgrid = {
      description = "PDFGrid PDF Tools";
      after = [ "network.target" ];
      wantedBy = [ "multi-user.target" ];

      environment = {
        PDFGRID_PORT = toString cfg.port;
      };

      serviceConfig = {
        ExecStart = "${cfg.package}/bin/pdfgrid";
        Restart = "on-failure";
        DynamicUser = true;
        RuntimeDirectory = "pdfgrid";
        StateDirectory = "pdfgrid";

        # Hardening
        NoNewPrivileges = true;
        ProtectSystem = "strict";
        ProtectHome = true;
        PrivateTmp = true;
        PrivateDevices = true;
        ProtectKernelTunables = true;
        ProtectKernelModules = true;
        ProtectControlGroups = true;
        RestrictSUIDSGID = true;
        MemoryDenyWriteExecute = false;
      };
    };

    networking.firewall.allowedTCPPorts = lib.mkIf cfg.openFirewall [ cfg.port ];
  };
}
